function cleandisplay(){
document.getElementById('display').value = '';
}
function appendvalue(value){
    document.getElementById('display').value += value;
}
function calculateresult(){
    document.getElementById('display').value
    =eval(document.getElementById('display').value);
}