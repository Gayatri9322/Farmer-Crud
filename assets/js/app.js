var cl=console.log;


const farmerform =document.getElementById('farmerform');
const fnameControl=document.getElementById('fname');
const mobilenControl=document.getElementById('mobileno');
const villnameControl=document.getElementById('villname');
const talnameControl=document.getElementById('talname');
const landareaControl=document.getElementById('landarea');
const croptypeControl=document.getElementById('croptype');
const farmBody=document.getElementById('farmBody');


let farmArr=[
    {
        fname :'Ramesh Patil',
        mobileno:'9768094372',
        villname: 'Nimbhora',
        talname: 'Bhadgoan',
        landarea:'3',
        croptype:'Cotton',
        farmID:'123'
},
    {
        fname :'Sachin Patil',
        mobileno:'562478931',
        villname: 'Kothli',
        talname: 'Pachora',
        landarea:'2',
        croptype:'Bhendi',
        farmID:'124'
},
];

function farmerTrs(arr){
 let result=''
 arr.forEach((ele,i) => {
    result+=`<tr id=${ele.farmID}>
                <td>${i+1}</td>
                <td>${ele.fname}</td>
                <td>${ele.mobileno}</td>
                <td>${ele.villname}</td>
                <td>${ele.talname}</td>
                <td>${ele.landarea}</td>
                <td>${ele.croptype}</td>
                <td>
                <button class="edit-button" type="button"><i class="fa-solid fa-pen-to-square" onClick="onEdit(this)"></i>Edit
                </button>
                <button class="delete-button" type="button"><i class="fa-solid fa-trash" onClick="onRemove(this)"></i> Delete
                </button>
                </td>
            </tr>`
    
 })
 farmBody.innerHTML=result;
}
farmerTrs(farmArr)




function onAddfarmer(eve){
  eve.preventDefault();
//   cl('Submitted')
 let newFarmer={
  fname:fnameControl.value,
  mobileno:mobilenControl.value,
  villname:villnameControl.value,
  talname:talnameControl.value,
  landarea:landareaControl.value,
  croptype:croptypeControl.value,
  farmID:crypto.randomUUID()
}
farmArr.push(newFarmer)
cl(farmArr); 
farmerform.reset();

let tr=document.createElement('tr');
tr.id=newFarmer.farmID;
tr.innerHTML=`<td>${farmArr.length}</td>
                <td>${newFarmer.fname}</td>
                <td>${newFarmer.mobileno}</td>
                <td>${newFarmer.villname}</td>
                <td>${newFarmer.talname}</td>
                <td>${newFarmer.landarea}</td>
                <td>${newFarmer.croptype}</td>
                <td>
                <button class="edit-button" type="button"><i class="fa-solid fa-pen-to-square" onClick="onEdit(this)"></i>Edit
                </button>
                <button class="delete-button" type="button"><i class="fa-solid fa-trash" onClick="onRemove(this)"></i> Delete
                </button>
            </td>`
   farmBody.append(tr)
}

farmerform.addEventListener('submit',onAddfarmer)