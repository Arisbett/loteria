ajax({
    "method":"get",
    "url":"js/data.json",
    "success":function(datas){
        var data = datas.dataInfo
        var list = document.getElementsByClassName('list')[0];
        var str = '';
        // Representación de datos
        data.forEach(function(v){
            str+=`<li>
                    <img src="${v.imgUrl}"/>
                    <span style="background:${v.color};">${v.zt}</span>
                    <p style="background:${v.color};">${v.tit}</p>
                    <p style="background:${v.color};">${v.tit1}</p>
                  </li>`;
        })
        
        list.innerHTML = str;
        // Obtener elementos de la página
        var liList = list.getElementsByTagName('li');
        var btn = document.getElementsByClassName('star')[0]
        
        // Declara un subíndice de antemano y dos variables para recibir el temporizador
        var count = 0;
        var timer = null;
        var timer1 = null;
        
        // Haga clic en el evento
        btn.addEventListener('click',function(){
            liList[count].style.borderColor='yellow';
              // Desactivar después de hacer clic
                 btn.disabled = 'true';
                 // Llamar al temporizador
              timer = setInterval(auto,100);
              
              // Limpia lentamente el primer temporizador después de 5 segundos
              setTimeout(function(){
                   clearInterval(timer);
               // Luego vuelve a llamar, la velocidad se vuelve más lenta
                   timer1 = setInterval(auto,500)
              },5000)
              
              // Llamar a la función de parada después de 10 segundos
              setTimeout(stop,10000);
              
        })
        
        
// Función de cambio de estilo
        function auto(){
            // Juzgue si es menor que la longitud de los datos cada vez y restablezca a cero después de no cumplir con las condiciones
            if(count < liList.length-1){
                count++;
            }else{
                count = 0;
            }
            // Borrar todos los estilos
           for (var i = 0 ; i < liList.length ; i++) {
                  liList[i].style.borderColor='';
           }
           // Agrega estilo al elemento especificado
           liList[count].style.borderColor='yellow';
           
        }
        // Obtener elementos de la página
        var mark = document.getElementsByClassName('mark')[0];
        var jp = document.getElementsByClassName('jiangPin')[0];
        var que = document.getElementsByClassName('que')[0];
        
        
        
        // Detener función
        function stop(){
            
            clearInterval(timer1);// Vacía el temporizador
            //Cambian de estado
            btn.disabled = ''
            var str = '';
            // Renderiza los datos dibujados
            for (var i = count ; i < count+1 ; i++) {
                 str+=`<li>
                    <img src="${data[i].imgUrl}"/>
                    <span style="background:${data[i].color};">${data[i].zt}</span>
                    <p style="background:${data[i].color};">${data[i].tit}</p>
                    <p style="background:${data[i].color};">${data[i].tit1}</p>
                  </li>`;
            }
            jp.innerHTML = str;
            // Mostrar la capa de máscara
            mark.style.display='block';
            
            
            // Haga clic para confirmar para ocultar la capa de máscara
            que.onclick = function(){
              mark.style.display='none';
            }
            
            
        }
        
        
        
    }
});
