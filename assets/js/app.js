var cl=console.log;


const farmerform =document.getElementById('farmerform');
const fnameControl=document.getElementById('fname');
const mobilenControl=document.getElementById('mobileno');
const villnameControl=document.getElementById('villname');
const talnameControl=document.getElementById('talname');
const landareaControl=document.getElementById('landarea');
const croptypeControl=document.getElementById('croptype');
const farmBody=document.getElementById('farmBody');
const addFarmbutton=document.getElementById('addFarmbutton');
const updateFarmbutton=document.getElementById('updateFarmbutton');
const farmTitle=document.getElementById('farmTitle');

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
{
    fname: 'Amit Patil',
    mobileno: '9876543210',
    villname: 'Nimbhora',
    talname: 'Bhadgaon',
    landarea: '4',
    croptype: 'Wheat',
    farmID: '125'
},
{
    fname: 'Rahul Pawar',
    mobileno: '8765432109',
    villname: 'Kothli',
    talname: 'Pachora',
    landarea: '3',
    croptype: 'Cotton',
    farmID: '126'
},
{
    fname: 'Suresh Chaudhari',
    mobileno: '7654321098',
    villname: 'Bhadgaon',
    talname: 'Bhadgaon',
    landarea: '5',
    croptype: 'Maize',
    farmID: '127'
},
{
    fname: 'Vijay Patil',
    mobileno: '9543210987',
    villname: 'Pimpalgaon',
    talname: 'Pachora',
    landarea: '2.5',
    croptype: 'Onion',
    farmID: '128'
},
{
    fname: 'Ramesh Pawar',
    mobileno: '8899776655',
    villname: 'Jalgaon',
    talname: 'Jalgaon',
    landarea: '6',
    croptype: 'Soybean',
    farmID: '129'
},
{
    fname: 'Prakash Patil',
    mobileno: '9876123450',
    villname: 'Paldhi',
    talname: 'Dharangaon',
    landarea: '3.5',
    croptype: 'Banana',
    farmID: '130'
},
{
    fname: 'Mahesh Pawar',
    mobileno: '8765123490',
    villname: 'Ajnad',
    talname: 'Bhadgaon',
    landarea: '4',
    croptype: 'Jowar',
    farmID: '131'
},
{
    fname: 'Nitin Chaudhari',
    mobileno: '7654123098',
    villname: 'Wakod',
    talname: 'Pachora',
    landarea: '2.5',
    croptype: 'Groundnut',
    farmID: '132'
}
];

function onEdit(ele){
  let EDIT_Id=ele.closest('tr').id; 
  let EDIT_OBJ=farmArr.find(f=>f.farmID===EDIT_Id)
  
  fnameControl.value=EDIT_OBJ.fname;
  mobilenControl.value=EDIT_OBJ.mobileno;
  villnameControl.value=EDIT_OBJ.villname;
  talnameControl.value=EDIT_OBJ.talname;
  landareaControl.value=EDIT_OBJ.landarea;
  croptypeControl.value=EDIT_OBJ.croptype;
  addFarmbutton.classList.add('d-none');
  updateFarmbutton.classList.remove('d-none')
  farmTitle.innerText='Update a Farmer Info'
  farmerform.setAttribute('edit-id',EDIT_Id);
}

function onUpdateFarmer(){
    let Update_ID=farmerform.getAttribute('edit-id')
    let Update_Obj={
        fname:fnameControl.value,
        mobileno:mobilenControl.value,
        villname:villnameControl.value,
        talname:talnameControl.value,
        landarea:landareaControl.value,
        croptype:croptypeControl.value,
        farmID:Update_ID

    }
    let getIndex=farmArr.findIndex(f=>{
        return f.farmID===Update_ID
    })
    farmArr[getIndex]=Update_Obj

    let tr = document.getElementById(Update_ID);

    tr.children[1].innerText = Update_Obj.fname;
    tr.children[2].innerText = Update_Obj.mobileno;
    tr.children[3].innerText = Update_Obj.villname;
    tr.children[4].innerText = Update_Obj.talname;
    tr.children[5].innerText = Update_Obj.landarea;
    tr.children[6].innerText = Update_Obj.croptype;

    farmerform.reset();
    updateFarmbutton.classList.add('d-none');
    addFarmbutton.classList.remove('d-none');
    Swal.fire({
    title: 'Updated Successfully!',
    text: 'Farmer details updated successfully.',
    icon: 'success',
    confirmButtonText: 'OK'
});
}

function onRemove(ele) {

    let REMOVE_ID = ele.closest('tr').id;

    Swal.fire({
        title: `Do you want to remove the farmer with id ${REMOVE_ID}?`,
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Confirm",
        denyButtonText: `Don't Remove`
    }).then((result) => {

        if (result.isConfirmed) {

            let removeIndex = farmArr.findIndex(f => f.farmID == REMOVE_ID);

            farmArr.splice(removeIndex, 1);

            ele.closest('tr').remove();

            Swal.fire({
                title: `Farmer with id ${REMOVE_ID} is removed successfully!`,
                icon: 'success',
                timer: 3000
            });
        }
    });
}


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
   swal.fire({
    title:`New Farmer Details Created Successfully!!!`,
    timer : 3000 ,
    icon: "success"
})
}


farmerform.addEventListener('submit',onAddfarmer);
updateFarmbutton.addEventListener('click',onUpdateFarmer);