export default function Todo({todo}){
    const {title} = todo
    return(
        <div className="card">
            <h3>Title: {title}</h3>
        </div>
    )
}