import java.util.Scanner;
 public class Test { 
	  public static void main(String[] args){ 
	  		  Scanner sc=new Scanner(System.in);
		// el número ingresado por el primer usuario
		  int i = 0;
		 // Número ingresado por el segundo usuario
		  int x = 0;
		   // primer número aleatorio
		  int o=(int)(Math.random() * 9);
		   // El segundo número aleatorio
		  int t=(int)(Math.random() * 9);
		  
		  for(int j=0;j<=3;j++){
			  	 System.out.println ("Ingrese el primer número:");
			  	if(sc.hasNextInt()){
			  		i=sc.nextInt();
			  	}
			  	 System.out.println ("Ingrese el segundo número:");
			  	if(sc.hasNextInt()){
					x=sc.nextInt();
				}
			  	 System.out.println ("El número ganador es:" + o + "" + t);
			  	 System.out.println ("Su número es:" + i + "" + x);
			  	if(i==o&&x==t){
			  		 System.out.println ("Has ganado un premio de $ 10,000");
				  	break;
			  	}
			  	if(i==t&&x==o){
			  		 System.out.println ("Has ganado un premio de $ 3,000");
			  		break;
			  	}
			  	if(i==o||x==t){
			  		 System.out.println ("Has ganado un premio de $ 1,000");
			  		break;
			  	}
			  	if(i==t||x==o){
			  		 System.out.println ("Has ganado un premio de $ 500");
			  		break;
			  	}
				  else{
					   System.out.println ("Su lotería no es válida, vuelva a comprar");
				  }
		 }
 } 
 }
