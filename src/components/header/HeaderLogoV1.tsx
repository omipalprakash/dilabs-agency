import Link from "next/link";
import logoLight from "@/assets/img/logo/logo-light.png"
import logo from "@/assets/img/logo/logo.png"
import Image from 'next/image';

interface DataType {
    logoColor?: boolean;
    openMenu?: () => void;
}

const HeaderLogoV1 = ({ logoColor = false, openMenu }: DataType) => {
    return (
        <>
            <div className="navbar-header">
                <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#navbar-menu" onClick={openMenu}>
                    <i className="fa-solid fa-bars"></i>
                </button>
                <Link className="navbar-brand" href="/">
                    {logoColor ?
                        <><Image src={logoLight} className="logo" alt="Logo" /></>
                        :
                        <><Image src={logo} className="logo" alt="Logo" /></>
                    }
                </Link>
            </div>
        </>
    );
};

export default HeaderLogoV1;