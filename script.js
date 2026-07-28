const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn') ;
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click' , function(){
    const taskText = taskInput.value.trim();

    if(taskText!== ''){
        const li = document.createElement('li');
        li.className = 'task-item'

        const span =  document.createElement('span');
        span.textContent =  taskText ;

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'actions';

        const checkBtn = document.createElement('button');
        checkBtn.className = 'check-btn';
        checkBtn.textContent = '✓' ;

        checkBtn.addEventListener('click', function() {
            li.classList.toggle('completed');
        });
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '🗑' ;

        deleteBtn.addEventListener('click' , function(){
            li.remove() ;
        });
        actionsDiv.appendChild(checkBtn);   
        actionsDiv.appendChild(deleteBtn);  
        
        li.appendChild(span); 
        li.appendChild(actionsDiv);

        taskList.appendChild(li);

        taskInput.value = '';
    }else{
        alert('Please write the task first !');
    }
});