import './Staffgrid.css'

export default function Staffgrid({ data }) {

    return (
        <div className="details">

            

            {data.map((val) => (
                <div className="box" key={val.id}>
                    <h3>{val.name}</h3>
                    <p>{val.department}</p>
                    <p>{val.staffId}</p>
                    <p>{val.phone}</p>
                </div>
            ))}

        </div>
    )
}