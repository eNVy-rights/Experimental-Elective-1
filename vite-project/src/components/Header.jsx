import './Header.css'
// import Registration from './Registration'
export default function Header(props) {

    return (
        <><header /><h1>{props.title}</h1><nav className="nav">

            <a href="#">Home</a>

            <a href="#">About</a>

            <a href="#">Contact</a>

        </nav></>
        
    )
}