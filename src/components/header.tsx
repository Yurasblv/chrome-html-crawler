import React from 'react';

interface HeaderProps {
    logo: string;
}

const Header: React.FC<HeaderProps> = ({ logo }) => {
    const version = import.meta.env.VITE_APP_VERSION || '0.0.1';
    const currentYear = new Date().getFullYear();

    return (
        <header className="header">
            <img src={logo} alt="Logo" style={{ height: '40px' }} />
            <p > © {currentYear} | Version: {version ?? 'unknown'}
            </p>
        </header>
    );
};

export default Header;