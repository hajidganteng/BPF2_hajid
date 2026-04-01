export default function HelloWorld(){
    const propsUserCard = {
        nama: "Lewis Hamilton",
        pole: "P2",
        tanggal: "2025-01-01"
    }
    return (
        <div>
            <img src="img/download.jpg" width="100%" />
            <h1>GP MIAMI</h1>
            <p>Hello Tiffosi</p>
            <GreatingBinjai/>
            <QuoteText/>
            <UserCard 
	            nama="Charles Leclerc" 
	            pole="P2"
	            tanggal={new Date().toLocaleDateString()}
	          />
            <UserCard {...propsUserCard}/>
        </div>
    )
}

function GreatingBinjai(){
    return(
        <small>wellcome To Miami</small>
    )
}

function UserCard(props){
    return (
        <div>
            <hr/>
            <h3>Nama: {props.nama}</h3>
            <p>Pole: {props.pole}</p>
            <p>:Tanggal {props.tanggal}</p>
        </div>
    )
}

function QuoteText() {
    const text = "FORZA FERRARI";
    const text2 = "SCUDERIA FERRARI";
    return (
        <div>
            <hr/>
            <p>{text.toLowerCase()}</p>
            <p>{text2.toUpperCase()}</p>
        </div>
    )
}