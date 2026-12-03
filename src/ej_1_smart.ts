// Dadas las siguientes dos clases, realizar las siguientes tareas:
// 1. Crear una clase abstracta SmartDevice y hacer que SmartTV y SmartSpeaker hereden de ella.
//    SmartDevice debe implementar todas las propiedades y métodos necesarios.
// 2. Agregar todos los getters y setters que falten.
// 3. Agregar la posibilidad de mutear y desmutear un dispositivo.
// 4. Crear una clase SmartLight que herede de SmartDevice.
// 5. SmartLight debe poder cambiar el brillo.
// 6. Agregar en SmartDevice un método para controlar que un valor esté entre 0 y 100,
//    y utilizarlo para ajustar el volumen y el brillo según corresponda.
// 7. Validar que las acciones del dispositivo solo sean posibles de ejecutar si este está encendido.
// 8. Crear una clase SmartDeviceManager que administre un arreglo de SmartDevices y realice las siguientes operaciones:
//      a. Agregar y quitar dispositivos, evitando duplicados.
//      b. Apagar y encender todos los dispositivos.
//      c. Verificar si todos los dispositivos están apagados.
//      d. Verificar si algún dispositivo está muteado.
//      e. Verificar si dos dispositivos son del mismo tipo.
//      f. Obtener todos los dispositivos encendidos.
//      g. Encontrar un dispositivo en particular por su ID.
//      h. Obtener el nombre de todos los dispositivos.

abstract class SmartDevice {
    private id: string;
    private name: string;
    private isOn: boolean;
    private volume: number;

    constructor(id: string, name: string, volume: number) {
        this.id = id;
        this.name = name;
        this.isOn = false;
        this.volume = volume;
    }

    turnOn(): void {
        this.isOn = true;
    }
    turnOff(): void {
        this.isOn = false;
    }
    setVolume(level: number): void {
        this.volume = this.clampValue(level);
    }

    getId(): string {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
    setName(name: string): void {
        this.name = name;
    }
    getIsOn(): boolean {
        return this.isOn;
    }
    getVolume(): number {
        return this.volume;
    }

    protected clampValue(value: number): number {
        return Math.min(100, Math.max(0, value));
    }

    abstract getStatus(): string;
}

class SmartTV extends SmartDevice {
    private currentChannel: number;

    constructor(id: string, name: string) {
        super(id, name, 10);
        this.currentChannel = 1;
    }

    changeChannel(channel: number): void {
        this.currentChannel = channel;
    }
    getCurrentChannel(): number {
        return this.currentChannel;
    }

    getStatus(): string {
        return `La TV ${this.getName()} está ${this.getIsOn() ? "prendida" : "apagada"} en el canal ${this.currentChannel}.`;
    }
}

class SmartSpeaker extends SmartDevice {
    private currentSong: string;

    constructor(id: string, name: string) {
        super(id, name, 5);
        this.currentSong = "None";
    }

    playSong(song: string): void {
        this.currentSong = song;
    }
    getCurrentSong(): string {
        return this.currentSong;
    }

    getStatus(): string {
        return `El parlante ${this.getName()} está ${this.getIsOn() ? "prendida" : "apagada"} con la canción ${this.currentSong}.`;
    }
}
