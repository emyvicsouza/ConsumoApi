import "./Toast.css"

export function Toast({ Toast}){
    return(
        <div className="toast-wrap">
            {Toast.map((t) =>(
                <div key={t.id} className={`toast toast-${t.type}`}>
                    {t.msg}
                </div>

            ))}
        </div>
    )
}