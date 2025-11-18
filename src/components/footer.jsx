import React from "react";
import '/src/App.css';
import '/src/index.css';

export default function Footer() {
    return(
    <footer className="footer_wrapper"> 
        <p><a className="bold_font_footer" href="tia_lu@icloud.com">Send me an email</a></p>
        <p><a className="bold_font_footer" href="https://www.instagram.com/citr_uss/">Instagram</a></p>
    </footer> 
    )
};

// import React from 'react';

// type HeaderProps = {
//   title: string;
// };

// function Header({ title }: HeaderProps) {
//   return <h1>{title}</h1>;
// }

// export default Header;