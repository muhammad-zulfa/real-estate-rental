import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Button, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
import useWallet from "../../hooks/useWallet";

function NavBar() {
  const { walletAddress, balance, isConnecting, connectWallet, formatAddress } =
    useWallet();

  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="#" className="me-lg-5">
          <img className="logo" src={logo} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link href="#action1">Marketplace</Nav.Link>
            <Nav.Link href="#action2" className="px-lg-3">
              About Us
            </Nav.Link>
            <Nav.Link href="#action3">Developers</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <div className="d-flex align-items-center order">
          <span className="line d-lg-inline-block d-none"></span>
          <i className="fa-regular fa-heart"></i>
          <div className="wallet-container d-none d-lg-flex flex-column align-items-end">
            {walletAddress && balance && (
              <div className="wallet-balance mb-1">Balance: {balance} ETH</div>
            )}
            <Button
              variant="primary"
              className="btn-primary"
              onClick={connectWallet}
              disabled={isConnecting || walletAddress}
            >
              {isConnecting ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Connecting...
                </>
              ) : walletAddress ? (
                formatAddress(walletAddress)
              ) : (
                "Connect Wallet"
              )}
            </Button>
          </div>
        </div>
      </Container>
    </Navbar>
  );
}

export default NavBar;
