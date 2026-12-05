// Generated from contracts/out/SavingJar.sol/SavingJar.json. Re-run after changing the contract.
export const savingJarAbi = [
  {
    "type": "constructor",
    "inputs": [
      {
        "name": "usdc_",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "admin_",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "acceptAdmin",
    "inputs": [],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "admin",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "approve",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "approveMany",
    "inputs": [
      {
        "name": "accounts",
        "type": "address[]",
        "internalType": "address[]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "approved",
    "inputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "balanceOf",
    "inputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "deposit",
    "inputs": [
      {
        "name": "amount",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "isApproved",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "listed",
    "inputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "pendingAdmin",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "revoke",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "saverCount",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "savers",
    "inputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "address"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "saversPage",
    "inputs": [
      {
        "name": "offset",
        "type": "uint256",
        "internalType": "uint256"
      },
      {
        "name": "limit",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "addrs",
        "type": "address[]",
        "internalType": "address[]"
      },
      {
        "name": "isApproved_",
        "type": "bool[]",
        "internalType": "bool[]"
      },
      {
        "name": "balances",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "totalSaved",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "transferAdmin",
    "inputs": [
      {
        "name": "newAdmin",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "usdc",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "address",
        "internalType": "contract IERC20"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "withdraw",
    "inputs": [
      {
        "name": "amount",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "event",
    "name": "AdminChanged",
    "inputs": [
      {
        "name": "previousAdmin",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "newAdmin",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "AdminTransferStarted",
    "inputs": [
      {
        "name": "admin",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "pendingAdmin",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Approved",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Deposited",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "amount",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Revoked",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "Withdrawn",
    "inputs": [
      {
        "name": "saver",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "amount",
        "type": "uint256",
        "indexed": false,
        "internalType": "uint256"
      }
    ],
    "anonymous": false
  },
  {
    "type": "error",
    "name": "BatchTooLarge",
    "inputs": []
  },
  {
    "type": "error",
    "name": "InsufficientBalance",
    "inputs": []
  },
  {
    "type": "error",
    "name": "InvalidAmount",
    "inputs": []
  },
  {
    "type": "error",
    "name": "NoTokensReceived",
    "inputs": []
  },
  {
    "type": "error",
    "name": "NotAdmin",
    "inputs": []
  },
  {
    "type": "error",
    "name": "NotPendingAdmin",
    "inputs": []
  },
  {
    "type": "error",
    "name": "ReentrancyGuardReentrantCall",
    "inputs": []
  },
  {
    "type": "error",
    "name": "SafeERC20FailedOperation",
    "inputs": [
      {
        "name": "token",
        "type": "address",
        "internalType": "address"
      }
    ]
  },
  {
    "type": "error",
    "name": "SaverNotApproved",
    "inputs": []
  },
  {
    "type": "error",
    "name": "ZeroAddress",
    "inputs": []
  }
] as const

export const savingJarBytecode = "0x60a060405234801561000f575f5ffd5b5060405161119f38038061119f83398101604081905261002e916100fa565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00556001600160a01b038216158061006f57506001600160a01b038116155b1561008d5760405163d92e233d60e01b815260040160405180910390fd5b6001600160a01b038281166080525f80546001600160a01b03191691831691821781556040517f7e644d79422f17c01e4894b5f4f588d331ebfa28653d42ae832dc59e38c9798f908290a3505061012b565b80516001600160a01b03811681146100f5575f5ffd5b919050565b5f5f6040838503121561010b575f5ffd5b610114836100df565b9150610122602084016100df565b90509250929050565b60805161104061015f5f395f8181610189015281816104060152818161083f015281816108bf01526108fe01526110405ff3fe608060405234801561000f575f5ffd5b5060043610610111575f3560e01c806375829def1161009e578063bb7070591161006e578063bb7070591461027f578063d8b964e614610292578063daea85c5146102b4578063dd51fd41146102c7578063f851a440146102da575f5ffd5b806375829def14610248578063a3165bb31461025b578063b514ff3e14610263578063b6b55f251461026c575f5ffd5b80633e413bee116100e45780633e413bee1461018457806364138230146101ab578063673448dd146101dd57806370a082311461020857806374a8f10314610235575f5ffd5b80630e18b68114610115578063267822471461011f5780632e1a7d4d1461014f5780632e2cf36414610162575b5f5ffd5b61011d6102ec565b005b600154610132906001600160a01b031681565b6040516001600160a01b0390911681526020015b60405180910390f35b61011d61015d366004610dbe565b61036d565b610175610170366004610dd5565b61047c565b60405161014693929190610e2f565b6101327f000000000000000000000000000000000000000000000000000000000000000081565b6101cd6101b9366004610ecd565b60036020525f908152604090205460ff1681565b6040519015158152602001610146565b6101cd6101eb366004610ecd565b6001600160a01b03165f9081526002602052604090205460ff1690565b610227610216366004610ecd565b60056020525f908152604090205481565b604051908152602001610146565b61011d610243366004610ecd565b610677565b61011d610256366004610ecd565b610730565b600454610227565b61022760065481565b61011d61027a366004610dbe565b6107d1565b61011d61028d366004610efa565b610a2a565b6101cd6102a0366004610ecd565b60026020525f908152604090205460ff1681565b61011d6102c2366004610ecd565b610abe565b6101326102d5366004610dbe565b610af1565b5f54610132906001600160a01b031681565b6001546001600160a01b031633146103175760405163058d9a1b60e01b815260040160405180910390fd5b5f8054336001600160a01b0319808316821784556001805490911690556040516001600160a01b0390921692909183917f7e644d79422f17c01e4894b5f4f588d331ebfa28653d42ae832dc59e38c9798f91a350565b610375610b19565b805f036103955760405163162908e360e11b815260040160405180910390fd5b335f90815260056020526040902054808211156103c557604051631e9acf1760e31b815260040160405180910390fd5b6103cf8282610f7f565b335f90815260056020526040812091909155600680548492906103f3908490610f7f565b9091555061042d90506001600160a01b037f0000000000000000000000000000000000000000000000000000000000000000163384610b34565b60405182815233907f7084f5476618d8e60b11ef0d7d3f06914655adb8793e28ff7f018d4c76d505d59060200160405180910390a25061047960015f516020610feb5f395f51905f5255565b50565b600454606090819081905f818710156104b3576104998783610f7f565b9050808610156104a65750845b60648111156104b3575060645b8067ffffffffffffffff8111156104cc576104cc610f98565b6040519080825280602002602001820160405280156104f5578160200160208202803683370190505b5094508067ffffffffffffffff81111561051157610511610f98565b60405190808252806020026020018201604052801561053a578160200160208202803683370190505b5093508067ffffffffffffffff81111561055657610556610f98565b60405190808252806020026020018201604052801561057f578160200160208202803683370190505b5092505f5b8181101561066d575f6004610599838b610fac565b815481106105a9576105a9610fbf565b905f5260205f20015f9054906101000a90046001600160a01b03169050808783815181106105d9576105d9610fbf565b6001600160a01b039283166020918202929092018101919091529082165f90815260029091526040902054865160ff9091169087908490811061061e5761061e610fbf565b9115156020928302919091018201526001600160a01b0382165f90815260059091526040902054855186908490811061065957610659610fbf565b602090810291909101015250600101610584565b5050509250925092565b5f546001600160a01b031633146106a157604051637bfa4b9f60e01b815260040160405180910390fd5b6001600160a01b0381166106c85760405163d92e233d60e01b815260040160405180910390fd5b6001600160a01b0381165f9081526002602052604090205460ff1615610479576001600160a01b0381165f81815260026020526040808220805460ff19169055517fb6fa8b8bd5eab60f292eca876e3ef90722275b785309d84b1de113ce0b8c4e749190a250565b5f546001600160a01b0316331461075a57604051637bfa4b9f60e01b815260040160405180910390fd5b6001600160a01b0381166107815760405163d92e233d60e01b815260040160405180910390fd5b600180546001600160a01b0319166001600160a01b038381169182179092555f8054604051929316917fe5cd1c804f1c9cc6d7009e4c0fb532f0e2d8863524c3323a6b3790c3f80bf25c9190a350565b6107d9610b19565b335f9081526002602052604090205460ff1661080857604051635b9e179d60e01b815260040160405180910390fd5b805f036108285760405163162908e360e11b815260040160405180910390fd5b6040516370a0823160e01b81523060048201525f907f00000000000000000000000000000000000000000000000000000000000000006001600160a01b0316906370a0823190602401602060405180830381865afa15801561088c573d5f5f3e3d5ffd5b505050506040513d601f19601f820116820180604052508101906108b09190610fd3565b90506108e76001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016333085610b73565b6040516370a0823160e01b81523060048201525f907f00000000000000000000000000000000000000000000000000000000000000006001600160a01b0316906370a0823190602401602060405180830381865afa15801561094b573d5f5f3e3d5ffd5b505050506040513d601f19601f8201168201806040525081019061096f9190610fd3565b905081811161099157604051639671a89f60e01b815260040160405180910390fd5b5f61099c8383610f7f565b335f908152600560205260408120805492935083929091906109bf908490610fac565b925050819055508060065f8282546109d79190610fac565b909155505060405181815233907f2da466a7b24304f47e87fa2e1e5a81b9831ce54fec19055ce277ca2f39ba42c49060200160405180910390a250505061047960015f516020610feb5f395f51905f5255565b5f546001600160a01b03163314610a5457604051637bfa4b9f60e01b815260040160405180910390fd5b806032811115610a77576040516305beb17160e11b815260040160405180910390fd5b5f5b81811015610ab857610ab0848483818110610a9657610a96610fbf565b9050602002016020810190610aab9190610ecd565b610ba9565b600101610a79565b50505050565b5f546001600160a01b03163314610ae857604051637bfa4b9f60e01b815260040160405180910390fd5b61047981610ba9565b60048181548110610b00575f80fd5b5f918252602090912001546001600160a01b0316905081565b610b21610cbe565b60025f516020610feb5f395f51905f5255565b610b418383836001610cef565b610b6e57604051635274afe760e01b81526001600160a01b03841660048201526024015b60405180910390fd5b505050565b610b81848484846001610d51565b610ab857604051635274afe760e01b81526001600160a01b0385166004820152602401610b65565b6001600160a01b038116610bd05760405163d92e233d60e01b815260040160405180910390fd5b6001600160a01b0381165f9081526003602052604090205460ff16610c54576001600160a01b0381165f818152600360205260408120805460ff191660019081179091556004805491820181559091527f8a35acfbc15ff81a39ae7d344fd709f28e8600b4aa8c65c6b64bfe7fe36bd19b0180546001600160a01b03191690911790555b6001600160a01b0381165f9081526002602052604090205460ff16610479576001600160a01b0381165f81815260026020526040808220805460ff19166001179055517f5d91bd0cecc45fef102af61de92c5462fadc884a5ce9d21c15e8a85198f2349e9190a250565b5f516020610feb5f395f51905f5254600203610ced57604051633ee5aeb560e01b815260040160405180910390fd5b565b60405163a9059cbb60e01b5f8181526001600160a01b038616600452602485905291602083604481808b5af1925060015f51148316610d45578383151615610d39573d5f823e3d81fd5b5f873b113d1516831692505b60405250949350505050565b6040516323b872dd60e01b5f8181526001600160a01b038781166004528616602452604485905291602083606481808c5af1925060015f51148316610dad578383151615610da1573d5f823e3d81fd5b5f883b113d1516831692505b604052505f60605295945050505050565b5f60208284031215610dce575f5ffd5b5035919050565b5f5f60408385031215610de6575f5ffd5b50508035926020909101359150565b5f8151808452602084019350602083015f5b82811015610e25578151865260209586019590910190600101610e07565b5093949350505050565b606080825284519082018190525f9060208601906080840190835b81811015610e715783516001600160a01b0316835260209384019390920191600101610e4a565b5050838103602080860191909152865180835291810192508601905f5b81811015610eae5782511515845260209384019390920191600101610e8e565b5050508281036040840152610ec38185610df5565b9695505050505050565b5f60208284031215610edd575f5ffd5b81356001600160a01b0381168114610ef3575f5ffd5b9392505050565b5f5f60208385031215610f0b575f5ffd5b823567ffffffffffffffff811115610f21575f5ffd5b8301601f81018513610f31575f5ffd5b803567ffffffffffffffff811115610f47575f5ffd5b8560208260051b8401011115610f5b575f5ffd5b6020919091019590945092505050565b634e487b7160e01b5f52601160045260245ffd5b81810381811115610f9257610f92610f6b565b92915050565b634e487b7160e01b5f52604160045260245ffd5b80820180821115610f9257610f92610f6b565b634e487b7160e01b5f52603260045260245ffd5b5f60208284031215610fe3575f5ffd5b505191905056fe9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00a26469706673582212203a82d339a500772c9541c5118e650ec81f97bc5bfd43e747193dc1136ae9831864736f6c634300081c0033" as const
