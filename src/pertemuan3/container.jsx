export default function Container({children}){
    return(
        <div className="card">
            <h1>jumat ngacir sabtu kocar kacir minggu yang penting hadir</h1>
            <br/>
                {children}
            <br/>
            <footer>
                <p>2025 - Politeknik Caltex Riau</p>
            </footer>
        </div>
    )
}