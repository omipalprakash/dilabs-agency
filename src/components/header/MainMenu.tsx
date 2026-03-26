import Link from "next/link";
import Image from 'next/image';
import logo from "@/assets/img/logo/logo.png"

interface DataType {
    isOpen: boolean;
    closeMenu: () => void;
    toggleSubMenu: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    toggleMegaMenu: (e: React.MouseEvent<Element>) => void;
}

const MainMenu = ({ isOpen, closeMenu, toggleSubMenu, toggleMegaMenu }: DataType) => {
    return (
        <>
            <div className={`collapse navbar-collapse collapse-mobile ${isOpen ? "show" : ""}`} id="navbar-menu">
                <Image src={logo} alt="Logo" />
                <button type="button" className="navbar-toggle" onClick={closeMenu}>
                    <i className="fa-solid fa-times"></i>
                </button>
                <ul className="nav navbar-nav navbar-center">
                    <li className="dropdown">
                        <Link href="#" scroll={false} className="dropdown-toggle active" onClick={toggleSubMenu}>Home</Link>
                        <ul className="dropdown-menu">
                            <li><Link href="/">Creative Agency</Link></li>
                            <li><Link href="/home-2">Digital Agency</Link></li>
                            <li><Link href="/home-3">Digital Marketing</Link></li>
                            <li><Link href="/business">Consulting Business</Link></li>
                            <li className="dropdown">
                                <Link href="#" scroll={false} className="dropdown-toggle" onClick={toggleSubMenu}>Home Dark Version</Link>
                                <ul className="dropdown-menu">
                                    <li><Link href="/home-1-dark">Creative Agency</Link></li>
                                    <li><Link href="/home-2-dark">Digital Agency</Link></li>
                                    <li><Link href="/home-3-dark">Digital Marketing</Link></li>
                                    <li><Link href="/business-dark">Consulting Business</Link></li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li className="dropdown megamenu-fw">
                        <Link href="#" scroll={false} className="dropdown-toggle" onClick={toggleSubMenu}>MegaMenu</Link>
                        <ul className="dropdown-menu megamenu-content">
                            <li>
                                <div className="row">
                                    <div className="col-menu col-lg-3">
                                        <h6 className="title" onClick={toggleMegaMenu}>Services</h6>
                                        <div className="content" >
                                            <ul className="menu-col ">
                                                <li><Link href="/services">Services Style One</Link></li>
                                                <li><Link href="/services-2">Services Style Two</Link></li>
                                                <li><Link href="/services-3">Services Style Three</Link></li>
                                                <li><Link href="/services-details/1">Services Single</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-menu col-lg-3">
                                        <h6 className="title" onClick={toggleMegaMenu}>Projects</h6>
                                        <div className="content">
                                            <ul className="menu-col">
                                                <li><Link href="/project-2-column">Project Two Column</Link></li>
                                                <li><Link href="/project-3-column">Project Three Colum</Link></li>
                                                <li><Link href="/project-carousel">Project Carousel</Link></li>
                                                <li><Link href="/project-details/1">Project Details</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-menu col-lg-3">
                                        <h6 className="title" onClick={toggleMegaMenu}>Team</h6>
                                        <div className="content">
                                            <ul className="menu-col">
                                                <li><Link href="/team">Team Style One</Link></li>
                                                <li><Link href="/team-2">Team Style Two</Link></li>
                                                <li><Link href="/team-3">Team Style Three</Link></li>
                                                <li><Link href="/team-details/1">Team Details</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-menu col-lg-3">
                                        <h6 className="title" onClick={toggleMegaMenu}>Other Pages</h6>
                                        <div className="content">
                                            <ul className="menu-col">
                                                <li><Link href="/about-us">About Us</Link></li>
                                                <li><Link href="/pricing">Pricing Table</Link></li>
                                                <li><Link href="/contact-us">Contact us</Link></li>
                                                <li><Link href="/not-found">Error page</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </li>
                    <li className="dropdown">
                        <Link href="#" scroll={false} className="dropdown-toggle" onClick={toggleSubMenu}>Services</Link>
                        <ul className="dropdown-menu">
                            <li><Link href="/services-details/2">Marketing Strategy</Link></li>
                            <li><Link href="/services-details/3">Enterprise Consulting</Link></li>
                            <li><Link href="/services-details/4">Growth Tracking</Link></li>
                            <li><Link href="/services-details/5">Social Media Marketing</Link></li>
                            <li><Link href="/services-details/6">Keyword Research</Link></li>
                        </ul>
                    </li>
                    <li className="dropdown">
                        <Link href="#" scroll={false} className="dropdown-toggle" onClick={toggleSubMenu}>Blog</Link>
                        <ul className="dropdown-menu">
                            <li><Link href="/blog-standard">Blog Standard</Link></li>
                            <li><Link href="/blog-with-sidebar">Blog With Sidebar</Link></li>
                            <li><Link href="/blog-2-column">Blog Grid Two Column</Link></li>
                            <li><Link href="/blog-3-column">Blog Grid Three Column</Link></li>
                            <li><Link href="/blog-single/1">Blog Single</Link></li>
                            <li><Link href="/blog-single-sidebar/1">Blog Single With Sidebar</Link></li>
                        </ul>
                    </li>
                    <li><Link href="/contact-us">contact</Link></li>
                </ul>
            </div>
        </>
    );
};

export default MainMenu;