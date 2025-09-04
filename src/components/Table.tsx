import { useState } from "react";
import "./scss/table.scss"

export default function Table(){

      const [groupData,setGroupData] = useState<[]>([])
      let primer =   [{
        id:1,
        fio: "Абдулаев максим",
        status:true
        },
      ]
      const handleStatusChange = (status,id) => {
        console.log(status,id)
      }
    return(
        <table border={1} cellPadding="10" className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>ФИО</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {primer.map(person => (
            <tr key={person.id}>
              <td>{person.id}</td>
              <td>{person.fio}</td>
              <button onClick={handleStatusChange(person.status , person.id)} style={person.status ? { background: '#218838' } : {background: '#c82333'}}
              >{person.status ? ('Присуствует') :('Отсуствует')}</button>
            </tr>
          ))}
        </tbody>
      </table>
    )
}