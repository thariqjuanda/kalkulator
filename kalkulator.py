import math

def tambah(a, b):
    return a + b

def kurang(a, b):
    return a - b

def kali(a, b):
    return a * b

def bagi(a, b):
    if b == 0:
        return "Error: Pembagian dengan nol tidak diperbolehkan!"
    return a / b

def sin_fungsi(x):
    return math.sin(math.radians(x))

def cos_fungsi(x):
    return math.cos(math.radians(x))

def tan_fungsi(x):
    return math.tan(math.radians(x))

def main():
    print("=== Kalkulator Sederhana ===")
    print("1. Penjumlahan (+)")
    print("2. Pengurangan (-)")
    print("3. Perkalian (*)")
    print("4. Pembagian (/)")
    print("5. Sinus (sin)")
    print("6. Kosinus (cos)")
    print("7. Tangen (tan)")
    print("8. Keluar")
    
    while True:
        try:
            pilihan = input("\nPilih operasi (1-8): ")
            
            if pilihan == '8':
                print("Terima kasih!")
                break
            
            if pilihan in ['1', '2', '3', '4']:
                num1 = float(input("Masukkan angka pertama: "))
                num2 = float(input("Masukkan angka kedua: "))
                
                if pilihan == '1':
                    hasil = tambah(num1, num2)
                elif pilihan == '2':
                    hasil = kurang(num1, num2)
                elif pilihan == '3':
                    hasil = kali(num1, num2)
                elif pilihan == '4':
                    hasil = bagi(num1, num2)
                
                print(f"Hasil: {hasil}")
            
            elif pilihan in ['5', '6', '7']:
                num = float(input("Masukkan sudut (derajat): "))
                
                if pilihan == '5':
                    hasil = sin_fungsi(num)
                elif pilihan == '6':
                    hasil = cos_fungsi(num)
                elif pilihan == '7':
                    hasil = tan_fungsi(num)
                
                print(f"Hasil: {hasil}")
            
            else:
                print("Pilihan tidak valid!")
                
        except ValueError:
            print("Input tidak valid! Masukkan angka yang benar.")
        except Exception as e:
            print(f"Terjadi kesalahan: {e}")

if __name__ == "__main__":
    main()

