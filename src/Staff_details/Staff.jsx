import './Staff.css'

export default function Staff({data}){

 return(
  <div className="container">

   

    <table border={1}>
      {data.map((val)=>(
        <tr key={val.id}>
          <td>{val.id}</td>
          <td>{val.name}</td>
          <td>{val.department}</td>
          <td>{val.staffId}</td>
          <td>{val.phone}</td>
        </tr>
      ))}
    </table>

  </div>
 )
}