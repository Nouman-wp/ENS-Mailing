// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

interface IENS {
    function setSubnodeOwner(bytes32 node, bytes32 label, address owner) external returns (bytes32);
    function setResolver(bytes32 node, address resolver) external;
    function owner(bytes32 node) external view returns (address);
}

interface IResolver {
    function setAddr(bytes32 node, address addr) external;
    function setText(bytes32 node, string calldata key, string calldata value) external;
}

contract SubnameRegistrar is Ownable, ReentrancyGuard {
    IENS public immutable ens;
    IResolver public immutable resolver;
    bytes32 public immutable parentNode;
    
    uint256 public registrationFee = 0.001 ether;
    mapping(bytes32 => address) public subnameOwners;
    mapping(address => string) public addressToSubname;
    mapping(string => address) public subnameToAddress;
    
    event SubnameRegistered(string indexed subname, address indexed owner, bytes32 indexed node);
    event RegistrationFeeUpdated(uint256 newFee);
    
    constructor(
        address _ens,
        address _resolver,
        bytes32 _parentNode
    ) {
        ens = IENS(_ens);
        resolver = IResolver(_resolver);
        parentNode = _parentNode;
    }
    
    function registerSubname(string calldata subname) external payable nonReentrant {
        require(bytes(subname).length > 0, "Subname cannot be empty");
        require(bytes(subname).length <= 32, "Subname too long");
        require(msg.value >= registrationFee, "Insufficient payment");
        require(subnameToAddress[subname] == address(0), "Subname already taken");
        
        bytes32 label = keccak256(bytes(subname));
        bytes32 node = keccak256(abi.encodePacked(parentNode, label));
        
        // Set subnode owner in ENS registry
        ens.setSubnodeOwner(parentNode, label, msg.sender);
        
        // Set resolver
        ens.setResolver(node, address(resolver));
        
        // Set address record in resolver
        resolver.setAddr(node, msg.sender);
        
        // Update mappings
        subnameOwners[node] = msg.sender;
        addressToSubname[msg.sender] = subname;
        subnameToAddress[subname] = msg.sender;
        
        emit SubnameRegistered(subname, msg.sender, node);
        
        // Refund excess payment
        if (msg.value > registrationFee) {
            payable(msg.sender).transfer(msg.value - registrationFee);
        }
    }
    
    function updateProfile(string calldata key, string calldata value) external {
        string memory subname = addressToSubname[msg.sender];
        require(bytes(subname).length > 0, "No subname registered");
        
        bytes32 label = keccak256(bytes(subname));
        bytes32 node = keccak256(abi.encodePacked(parentNode, label));
        
        resolver.setText(node, key, value);
    }
    
    function isSubnameAvailable(string calldata subname) external view returns (bool) {
        return subnameToAddress[subname] == address(0);
    }
    
    function getSubnameOwner(string calldata subname) external view returns (address) {
        return subnameToAddress[subname];
    }
    
    function getUserSubname(address user) external view returns (string memory) {
        return addressToSubname[user];
    }
    
    function setRegistrationFee(uint256 _fee) external onlyOwner {
        registrationFee = _fee;
        emit RegistrationFeeUpdated(_fee);
    }
    
    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
