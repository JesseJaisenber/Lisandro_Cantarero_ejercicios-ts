class CuentaBancaria {
  titular: string; 
  saldo: number;   

  // Constructor que recibe el nombre del titular
  constructor(titular: string) {
    this.titular = titular;
    this.saldo = 0;
  }

  // Depositar dinero
  depositar(monto: number): void {
    if (monto <= 0) {
      console.log("Error: el monto a depositar debe ser mayor a 0");
      return;
    }
    this.saldo += monto;
    console.log(`Depósito exitoso: $${monto}. Saldo actual: $${this.saldo}`);
  }

  // Retirar dinero
  retirar(monto: number): void {
    if (monto <= 0) {
      console.log("Error: el monto a retirar debe ser mayor a 0");
      return;
    }
    if (monto > this.saldo) {
      console.log("Error: saldo insuficiente para realizar el retiro");
      return;
    }
    this.saldo -= monto;
    console.log(`Retiro exitoso: $${monto}. Saldo actual: $${this.saldo}`);
  }

  // Consultar el Saldo
  consultarSaldo(): void {
    console.log(`Saldo de ${this.titular}: $${this.saldo}`);
  }
}

const cuentaJuan = new CuentaBancaria("Juan Pérez");

cuentaJuan.depositar(1000); 
cuentaJuan.retirar(200);    
cuentaJuan.retirar(1000);   
cuentaJuan.depositar(-50);  
cuentaJuan.consultarSaldo(); 
