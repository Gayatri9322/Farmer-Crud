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
    title:`New Todo Item Created Successfully!!!`,
    timer : 3000 ,
    icon: "success"
})
}


farmerform.addEventListener('submit',onAddfarmer)