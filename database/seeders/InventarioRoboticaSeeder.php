<?php

namespace Database\Seeders;

use App\Models\Categoria;
use App\Models\Item;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InventarioRoboticaSeeder extends Seeder
{
    public function run(): void
    {
        $catalogo = [
            ['PLACAS ARDUINO', 'ARD', [
                ['ARDUINO UNO R3', '28000.00', 8],
                ['ARDUINO NANO', '16000.00', 12],
                ['ARDUINO MEGA 2560', '42000.00', 4],
            ]],
            ['SENSORES', 'SEN', [
                ['SENSOR ULTRASÓNICO HC-SR04', '4300.00', 14],
                ['SENSOR DE TEMPERATURA Y HUMEDAD DHT22', '8900.00', 8],
                ['SENSOR INFRARROJO SIGUELÍNEAS TCRT5000', '3100.00', 16],
            ]],
            ['MOTORES Y ACTUADORES', 'MOT', [
                ['MICROSERVO SG90', '7500.00', 10],
                ['MOTOR DC TT 6 V CON REDUCTORA', '6500.00', 12],
                ['MOTOR PASO A PASO 28BYJ-48 5 V', '11000.00', 6],
            ]],
            ['CABLES Y CONECTORES', 'CAB', [
                ['JUEGO DE 40 CABLES DUPONT MACHO-MACHO', '5200.00', 18],
                ['JUEGO DE 40 CABLES DUPONT MACHO-HEMBRA', '5300.00', 14],
                ['CABLE USB A A USB B PARA ARDUINO UNO', '4400.00', 9],
            ]],
            ['CONTROLADORES DE MOTORES', 'DRV', [
                ['MÓDULO PUENTE H L298N', '8700.00', 7],
                ['MÓDULO CONTROLADOR ULN2003', '4700.00', 6],
                ['MÓDULO CONTROLADOR A4988', '9800.00', 5],
            ]],
            ['ALIMENTACIÓN', 'ALI', [
                ['FUENTE DE ALIMENTACIÓN 5 V 2 A', '13000.00', 6],
                ['PORTAPILAS PARA 4 AA CON INTERRUPTOR', '4500.00', 10],
                ['MÓDULO REDUCTOR DE TENSIÓN LM2596', '6500.00', 8],
            ]],
            ['PROTOTIPADO', 'PROT', [
                ['PROTOBOARD DE 830 PUNTOS', '6200.00', 11],
                ['PLACA PERFORADA DE 5 X 7 CM', '2400.00', 15],
                ['KIT DE RESISTENCIAS DE 1/4 W', '5900.00', 6],
            ]],
            ['COMUNICACIÓN INALÁMBRICA', 'COM', [
                ['MÓDULO BLUETOOTH HC-05', '12500.00', 6],
                ['MÓDULO WI-FI ESP8266 ESP-01', '10500.00', 5],
                ['MÓDULO DE RADIO NRF24L01', '7900.00', 8],
            ]],
            ['PANTALLAS E INDICADORES', 'PAN', [
                ['PANTALLA LCD 16 X 2 CON I2C', '14900.00', 6],
                ['PANTALLA OLED I2C DE 0,96 PULGADAS', '11900.00', 5],
                ['KIT DE LEDS DE 5 MM SURTIDOS', '3200.00', 10],
            ]],
            ['ESTRUCTURA MECÁNICA', 'MEC', [
                ['CHASIS ACRÍLICO PARA ROBOT 2WD', '18000.00', 4],
                ['RUEDA DE 65 MM PARA MOTOR TT', '4600.00', 12],
                ['RUEDA LOCA GIRATORIA PARA ROBOT', '3900.00', 7],
            ]],
        ];

        DB::transaction(function () use ($catalogo): void {
            foreach ($catalogo as [$descripcion, $abreviatura, $items]) {
                $categoria = Categoria::firstOrCreate(
                    ['descripcion' => $descripcion],
                    ['abreviatura' => $abreviatura],
                );

                if (! $categoria->wasRecentlyCreated && ! $categoria->sn_activo) {
                    continue;
                }

                foreach ($items as [$nombre, $precio, $cantidad]) {
                    Item::firstOrCreate(
                        ['descripcion' => $nombre],
                        ['id_categoria' => $categoria->id, 'precio' => $precio, 'cantidad' => $cantidad],
                    );
                }
            }
        });
    }
}
