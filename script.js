function calculateLove( ) {

    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();
    
    if (name1 && name2) {
        const hash = (name1 + name2).split('').reduce((acc, char)=> acc + char.charCodeAt(0), 0);
        const lovePercentage = (hash % 101);
        document.getElementById("result").textContent = `You have ${lovePercentage}% love compatibility!`;

    }  else { 
        document.getElementById("result").textContent = "Please enter both names.";
    }




}