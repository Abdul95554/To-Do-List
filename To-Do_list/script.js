let listContainer=  document.querySelector('.listContainer');
let addBtn = document.querySelector('.addBtn');
let inputValue = document.querySelector('#inputValue');

let list = [];

function renderList(arr){  
  listContainer.innerHTML=''
arr.map(obj=>{
let divElem=  document.createElement('div');
divElem.classList.add('list');
divElem.innerHTML=`
<p>${obj.text}</p>

`
let btnElem = document.createElement('button');
btnElem.innerText='Delete'
btnElem.classList.add('delBtn')
divElem.append(btnElem)
divElem.onclick =()=>{
delHandleBtn(obj.id)
}
  listContainer.append(divElem)
})
}
renderList(list);

function handleValueInput(){
  let obj = {
    id:Date.now(),
    text:inputValue.value
  }
  list.unshift(obj);  
  renderList(list)
  inputValue.value='';
 
}
function delHandleBtn (id){
let x = list.filter(obj=>{
  return obj.id!==id
})
list=x
renderList(list)

}

addBtn.addEventListener('click',handleValueInput)

