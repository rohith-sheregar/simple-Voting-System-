let md=[
    {n:"Rohith",i:"4MW23Cs120"},
    {n:"Nishith Poojary",i:"4MW23CS087"},
    {n:"Reynold Dsouza",i:"4MW23CS119"},
    {n:"Prajwal Shanbhag",i:"4MW23CS095"},
    {n:"Pruthvi",i:"4MW23CS108"}
];

let fd=[
    {n:"Aditi Sharma",i:"1RV23IS022"},
    {n:"Priya Rao",i:"1RV23BT045"},
    {n:"Anjali Kumar",i:"1RV23CS099"},
    {n:"Neha Gupta",i:"1RV23EC033"},
    {n:"Sana Mir",i:"1RV23CH008"}
];

let p=document.body.className.includes('m')?'m':'f';

let d=p==='m'?md:fd;

rndr(d);

tmr(600);

function rndr(x){
    let lst=document.getElementById('lst');

    lst.innerHTML='';

    let s=localStorage.getItem('v_'+p);

    for(let i=0;i<x.length;i++){
        let c=document.createElement('div');

        c.className='crd';
        c.innerText=x[i].n+" ("+x[i].i+")";
        c.dataset.id=x[i].i;

        if(x[i].i===s){
            c.classList.add('sel');
        }

        c.onclick=function(){
            let a=document.querySelectorAll('.crd');

            for(let j=0;j<a.length;j++){
                a[j].classList.remove('sel');
            }

            this.classList.add('sel');
            localStorage.setItem('v_'+p,this.dataset.id);
        };

        lst.appendChild(c);
    }
}

function fltr(){
    let f=document.getElementById('src').value.toLowerCase();

    let n=[];

    for(let i=0;i<d.length;i++){
        if(d[i].n.toLowerCase().includes(f)||d[i].i.toLowerCase().includes(f)){
            n.push(d[i]);
        }
    }

    rndr(n);
}

function cnfrm(){
    let m=localStorage.getItem('v_m');
    let f=localStorage.getItem('v_f');

    if(m&&f){
        alert("Vote Confirmed!\nMale ID: "+m+"\nFemale ID: "+f);
    }
    else{
        alert("Incomplete! Please select a "+(!m?"Male":"Female")+".");
    }
}

function tmr(t){
    let e=document.getElementById('tmr');

    setInterval(
        function(){
            let m=parseInt(t/60,10);
            let s=parseInt(t%60,10);

            m=m<10?"0"+m:m;
            s=s<10?"0"+s:s;

            if(e){
                e.textContent=m+":"+s;
            }

            if(--t<0){
                t=0;
            }
        },
        1000
    );
}