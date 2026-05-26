export default function Display(props) {

    return (

        <div className="display-box">

            <h2>

                {props.datainput.slice(0, props.cursorPosition)}

                <span className="cursor"></span>

                {props.datainput.slice(props.cursorPosition)}

            </h2>

        </div>
    )
}