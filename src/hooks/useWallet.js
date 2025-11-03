import { useState, useEffect } from "react";
import { ethers } from "ethers";

const useWallet = () => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [balance, setBalance] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkIfWalletIsConnected();

    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
      window.ethereum.on("chainChanged", () => window.location.reload());
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged
        );
      }
    };
  }, []);

  useEffect(() => {
    if (walletAddress) {
      getBalance(walletAddress);
    }
  }, [walletAddress]);

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      setWalletAddress(null);
      setBalance(null);
    } else {
      setWalletAddress(accounts[0]);
    }
  };

  const checkIfWalletIsConnected = async () => {
    try {
      if (!window.ethereum) {
        setError("Please install MetaMask to use this feature");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_accounts",
      });

      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);
      }
    } catch (err) {
      console.error("Error checking wallet connection:", err);
      setError("Error checking wallet connection");
    }
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        setError("Please install MetaMask to connect your wallet");
        alert("Please install MetaMask to connect your wallet");
        return;
      }

      setIsConnecting(true);
      setError(null);

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);
      }
    } catch (err) {
      console.error("Error connecting wallet:", err);
      if (err.code === 4001) {
        setError("Please connect to MetaMask");
      } else {
        setError("Error connecting to wallet");
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const getBalance = async (address) => {
    try {
      if (!window.ethereum) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(address);

      const balanceInEth = ethers.formatEther(balance);
      setBalance(parseFloat(balanceInEth).toFixed(4));
    } catch (err) {
      console.error("Error getting balance:", err);
      setError("Error fetching balance");
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setBalance(null);
    setError(null);
  };

  const formatAddress = (address) => {
    if (!address) return "";
    return `${address.substring(0, 6)}...${address.substring(
      address.length - 4
    )}`;
  };

  return {
    walletAddress,
    balance,
    isConnecting,
    error,
    connectWallet,
    disconnectWallet,
    formatAddress,
  };
};

export default useWallet;
