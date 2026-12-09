let tasks = [];
const addbtn = document.getElementById("addbtn");
const taskinput = document.getElementById("taskinput");
const prioritysel = document.getElementById("priority");
const tasklis = document.getElementById('tasklist');
addbtn.addEventListener('click' , (e) => {
    // console.log(e.target);
    let taskname = taskinput.value.trim();
    if(!taskname)return;
   // console.log(taskname);
    
     const priority = prioritysel.value;
     let task = {
        name : taskname,
        priority : priority,
        completed : false
     }
      if(tasks.some(t => t.name === taskname)){
        return;
      } // this removes the same character from appearing again..
      taskinput.value = "";
      prioritysel.value = "Low";
     
     tasks.push(task);
     const li = document.createElement('li');
     const delbtn = document.createElement('button');
     delbtn.textContent = 'Delete';
     li.appendChild(delbtn);
     li.textContent = task.name + '-' + task.priority;
     tasklis.appendChild(li);
     console.log(tasks);
     
   //  console.log([...tasks]);
     
});

