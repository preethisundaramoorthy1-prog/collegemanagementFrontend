import './Studentgrid.css';
export default function Studentgrid({data}){
    
    return (
        <div className="details">
            
                {
                    data?.map((val)=>{
                        return(
                            <div className='box' key={val.id} >
                                <h3>{val?.name}</h3>
                                <p>{val?.course}</p>
                                <p>{val?.rollno}</p>
                                <p>{val?.regno}</p>
                                <p>{val?.duration}</p>
                            </div>
                        )
                    })
                }
        </div>
    )
}