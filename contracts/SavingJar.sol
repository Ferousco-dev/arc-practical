// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title SavingJar
/// @notice An approved-depositor USDC saving jar with publicly readable balances.
/// @dev Intended for Arc USDC at 0x3600000000000000000000000000000000000000.
/// All amounts are raw token units (6 decimals for Arc USDC). The admin cannot
/// move saver funds. Direct ERC-20 transfers do not create saver credits.
contract SavingJar is ReentrancyGuard {
    using SafeERC20 for IERC20;

    error ZeroAddress();
    error NotAdmin();
    error NotPendingAdmin();
    error SaverNotApproved();
    error InvalidAmount();
    error BatchTooLarge();
    error InsufficientBalance();
    error NoTokensReceived();

    event AdminChanged(address indexed previousAdmin, address indexed newAdmin);
    event AdminTransferStarted(address indexed admin, address indexed pendingAdmin);
    event Approved(address indexed saver);
    event Revoked(address indexed saver);
    /// @dev Amount is the actual token amount received and credited.
    event Deposited(address indexed saver, uint256 amount);
    event Withdrawn(address indexed saver, uint256 amount);

    /// @notice The immutable ERC-20 used for all deposits and withdrawals.
    IERC20 public immutable usdc;
    /// @notice Current administrator.
    address public admin;
    /// @notice Nominated administrator, who must accept the handover.
    address public pendingAdmin;
    /// @notice Whether an address is currently permitted to deposit.
    mapping(address => bool) public approved;
    /// @notice Whether an address has ever been added to the saver directory.
    mapping(address => bool) public listed;
    /// @notice Every address ever approved, in first-approval order; never removed.
    address[] public savers;
    /// @notice Each saver's withdrawable balance in raw token units.
    mapping(address => uint256) public balanceOf;
    /// @notice Sum of all credited saver balances, in raw token units.
    uint256 public totalSaved;

    modifier onlyAdmin() {
        if (msg.sender != admin) revert NotAdmin();
        _;
    }

    /// @notice Creates a jar with the specified administrator.
    /// @param usdc_ Token address; use 0x3600000000000000000000000000000000000000 on Arc.
    /// @param admin_ Initial administrator address.
    constructor(address usdc_, address admin_) {
        if (usdc_ == address(0) || admin_ == address(0)) revert ZeroAddress();
        usdc = IERC20(usdc_);
        admin = admin_;
        emit AdminChanged(address(0), admin_);
    }

    /// @notice Nominates a nonzero address to accept administration.
    /// @param newAdmin Proposed administrator; replaces any previous nomination.
    function transferAdmin(address newAdmin) external onlyAdmin {
        if (newAdmin == address(0)) revert ZeroAddress();
        pendingAdmin = newAdmin;
        emit AdminTransferStarted(admin, newAdmin);
    }

    /// @notice Accepts administration; callable only by the pending administrator.
    function acceptAdmin() external {
        if (msg.sender != pendingAdmin) revert NotPendingAdmin();
        address previousAdmin = admin;
        admin = msg.sender;
        pendingAdmin = address(0);
        emit AdminChanged(previousAdmin, msg.sender);
    }

    /// @notice Allows a nonzero saver to deposit and lists them once permanently.
    /// @param saver Address to approve. Repeated approval is a no-op.
    function approve(address saver) external onlyAdmin {
        _approve(saver);
    }

    /// @notice Revokes deposit permission without affecting withdrawal rights.
    /// @param saver Nonzero address to revoke. Repeated revocation is a no-op.
    function revoke(address saver) external onlyAdmin {
        if (saver == address(0)) revert ZeroAddress();
        if (approved[saver]) {
            approved[saver] = false;
            emit Revoked(saver);
        }
    }

    /// @notice Approves up to 50 addresses atomically; rejects larger batches.
    /// @param accounts Nonzero saver addresses; duplicates are harmless.
    function approveMany(address[] calldata accounts) external onlyAdmin {
        uint256 length = accounts.length;
        if (length > 50) revert BatchTooLarge();
        for (uint256 i; i < length; ++i) {
            _approve(accounts[i]);
        }
    }

    /// @notice Deposits tokens for the approved caller, crediting actual receipts.
    /// @param amount Positive raw token amount to transfer using the caller's allowance.
    /// @dev Emits the received amount, not necessarily the requested amount.
    function deposit(uint256 amount) external nonReentrant {
        if (!approved[msg.sender]) revert SaverNotApproved();
        if (amount == 0) revert InvalidAmount();

        uint256 beforeBalance = usdc.balanceOf(address(this));
        usdc.safeTransferFrom(msg.sender, address(this), amount);
        uint256 afterBalance = usdc.balanceOf(address(this));
        if (afterBalance <= beforeBalance) revert NoTokensReceived();
        uint256 received = afterBalance - beforeBalance;

        balanceOf[msg.sender] += received;
        totalSaved += received;
        emit Deposited(msg.sender, received);
    }

    /// @notice Withdraws the caller's own savings, even after approval is revoked.
    /// @param amount Positive raw token amount, no greater than the caller's balance.
    function withdraw(uint256 amount) external nonReentrant {
        if (amount == 0) revert InvalidAmount();
        uint256 saved = balanceOf[msg.sender];
        if (amount > saved) revert InsufficientBalance();

        balanceOf[msg.sender] = saved - amount;
        totalSaved -= amount;
        usdc.safeTransfer(msg.sender, amount);
        emit Withdrawn(msg.sender, amount);
    }

    /// @notice Returns whether an address currently has deposit permission.
    /// @param saver Address to query.
    /// @return Whether the saver is approved.
    function isApproved(address saver) external view returns (bool) {
        return approved[saver];
    }

    /// @notice Returns the number of unique addresses ever approved.
    /// @return The append-only saver directory length.
    function saverCount() external view returns (uint256) {
        return savers.length;
    }

    /// @notice Returns a page of savers, including revoked addresses.
    /// @param offset Starting index; an offset at or beyond the end returns empty arrays.
    /// @param limit Requested page size, clamped to 100 and the remaining directory length.
    /// @return addrs Saver addresses in first-approval order.
    /// @return isApproved_ Current approval flags corresponding to addrs.
    /// @return balances Current credited balances corresponding to addrs.
    function saversPage(uint256 offset, uint256 limit)
        external
        view
        returns (address[] memory addrs, bool[] memory isApproved_, uint256[] memory balances)
    {
        uint256 length = savers.length;
        uint256 count;
        if (offset < length) {
            count = length - offset;
            if (limit < count) count = limit;
            if (count > 100) count = 100;
        }

        addrs = new address[](count);
        isApproved_ = new bool[](count);
        balances = new uint256[](count);
        for (uint256 i; i < count; ++i) {
            address saver = savers[offset + i];
            addrs[i] = saver;
            isApproved_[i] = approved[saver];
            balances[i] = balanceOf[saver];
        }
    }

    function _approve(address saver) private {
        if (saver == address(0)) revert ZeroAddress();
        if (!listed[saver]) {
            listed[saver] = true;
            savers.push(saver);
        }
        if (!approved[saver]) {
            approved[saver] = true;
            emit Approved(saver);
        }
    }
}
