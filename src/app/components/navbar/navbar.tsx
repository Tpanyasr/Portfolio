import "@styles/navbar.css";

export default function Navbar(){
    return (
        <nav id ="navbar">
            {/* using classname because this is a reusable component!! */}
            <ul className ="navitems">
                <li><a href="#home">Home</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    );
}