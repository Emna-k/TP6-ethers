// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Coffre {
    mapping(address => uint256) public soldes;

    function deposer() external payable {
        soldes[msg.sender] += msg.value;
    }

    function retirer() external {
        uint256 montant = soldes[msg.sender];
        require(montant > 0, "rien a retirer");

        soldes[msg.sender] = 0; // 1. effet

        (bool ok, ) = msg.sender.call{value: montant}(""); // 2. interaction
        require(ok, "echec du transfert");
    }
    function total() external view returns (uint256) {
        return address(this).balance;
    }
}