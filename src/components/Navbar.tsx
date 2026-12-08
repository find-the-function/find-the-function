'use client';

import { useSession } from 'next-auth/react'; // v5 compatible
import { usePathname } from 'next/navigation';
import { Container, Image, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import { BoxArrowRight, Briefcase, Lock, PersonFill, PersonPlusFill } from 'react-bootstrap-icons';
import Link from 'next/link';
import React from 'react';
import './search.css';


const NavBar: React.FC = () => {
  const { data: session, status } = useSession();
  const pathName = usePathname();
  if (status === 'loading') return null;
  const currentUser = session?.user?.email;
  const role = session?.user?.role;
  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={Link} href={session ? '/home' : '/'} className="d-flex align-items-center">
          <Image src="/logo.png" alt="Find the Function" height={80} />
        </Navbar.Brand>
        <div className="d-flex gap-3">
        <Nav.Link as={Link} href="/add" active={pathName === '/add'}>New Post</Nav.Link>
        <Nav.Link as={Link} href="/list" active={pathName === '/list'}>My Events</Nav.Link>
        </div>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="rounded-button">
          {currentUser && pathName === "/home" && (
              <>
                <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet"></link>
                  <div className="row justify-content-center">
                    <div className="search-container">
                      <input type="text" className="form-control search-input" placeholder="Search..." />
                      <i className="fas fa-search search-icon"></i>
                    </div>
                  </div>
              </>
            )}
          <Nav className="ms-auto">
            {session ? (
              <NavDropdown id="login-dropdown" title={currentUser}>
                { (role === 'ADMIN') && (<NavDropdown.Item as={Link} href="/admin">
                  <Briefcase />
                  {' '}
                  Admin Dashboard
                </NavDropdown.Item>) }
                <NavDropdown.Item as={Link} id="login-dropdown-sign-out" href="/api/auth/signout">
                  <BoxArrowRight />
                  {' '}
                  Sign Out
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} id="login-dropdown-change-password" href="/auth/change-password">
                  <Lock />
                  {' '}
                  Change Password
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <NavDropdown id="login-dropdown" title="Login">
                <NavDropdown.Item as={Link} id="login-dropdown-sign-in" href="/auth/signin">
                  <PersonFill />
                  Sign in
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} id="login-dropdown-sign-up" href="/auth/signup">
                  <PersonPlusFill />
                  Sign up
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
