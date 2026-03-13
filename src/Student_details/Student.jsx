import './Student.css';
export default function Student({data}) {
    
    return (
        <div className="container">
            
            <table border={1}>
                {
                    data?.map((val)=>{
                        return(
                            <tr key={val.id}>
                                <td>{val?.id}</td>
                                <td>{val?.name}</td>
                                <td>{val?.course}</td>
                                <td>{val?.rollno}</td>
                                <td>{val?.duration}</td>
                                <td>{val?.regno}</td>
                                
                            </tr>
                        )
                    })
                }
            </table>
        </div>
    )
}