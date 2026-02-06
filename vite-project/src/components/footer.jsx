//make something
export default function footer(props){
    //props is not necessary written as props
    
    return(
        <footer>
            <p>
                {props.year} {props.company.estdyear}
            </p>
        </footer>
    )
}