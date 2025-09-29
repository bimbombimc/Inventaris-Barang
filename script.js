const form = document.getElementById("borrowForm");
const dataBody = document.getElementById("dataBody");

let editRow = null;
let nomor = 1; 
let dataRows = [];

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const namaPeminjam = document.getElementById("namaPeminjam").value;
    const email = document.getElementById("email").value;
    const kelas = document.getElementById("kelas").value;
    const namaPetugas = document.getElementById("namaPetugas").value;
    const barang = document.getElementById("barang").value;
    const tanggal = document.getElementById("tanggal").value;
    const jamPinjam = document.getElementById("jamPinjam").value;
    const jamKembali = document.getElementById("jamKembali").value;

    if (editRow) {
        const index = editRow.rowIndex - 1; 
        dataRows[index] = [
            nomor, 
            namaPeminjam, 
            email, 
            kelas, 
            namaPetugas, 
            barang, 
            tanggal, 
            jamPinjam, 
            jamKembali
        ];

        editRow.cells[1].textContent = namaPeminjam;
        editRow.cells[2].textContent = email;
        editRow.cells[3].textContent = kelas;
        editRow.cells[4].textContent = namaPetugas;
        editRow.cells[5].textContent = barang;
        editRow.cells[6].textContent = tanggal;
        editRow.cells[7].textContent = jamPinjam;
        editRow.cells[8].textContent = jamKembali;

        editRow = null; 
    } else {
        const newData = [
            nomor++, 
            namaPeminjam, 
            email, 
            kelas, 
            namaPetugas, 
            barang, 
            tanggal, 
            jamPinjam, 
            jamKembali
        ];
        dataRows.push(newData); 

        const newRow = dataBody.insertRow();
        newRow.innerHTML = `
            <td>${newData[0]}</td>
            <td>${newData[1]}</td>
            <td>${newData[2]}</td>
            <td>${newData[3]}</td>
            <td>${newData[4]}</td>
            <td>${newData[5]}</td>
            <td>${newData[6]}</td>
            <td>${newData[7]}</td>
            <td>${newData[8]}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editRowData(this)">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteRowData(this)">Hapus</button>
                <button class="btn btn-primary btn-sm" onclick="printRow(this)">Print</button>
            </td>
        `;
    }

    form.reset();
});

function editRowData(button) {
    editRow = button.parentElement.parentElement; 
    const rowIndex = editRow.rowIndex - 1; 
    const rowData = dataRows[rowIndex]; 

    document.getElementById("namaPeminjam").value = rowData[1];
    document.getElementById("email").value = rowData[2];
    document.getElementById("kelas").value = rowData[3];
    document.getElementById("namaPetugas").value = rowData[4];
    document.getElementById("barang").value = rowData[5];
    document.getElementById("tanggal").value = rowData[6];
    document.getElementById("jamPinjam").value = rowData[7];
    document.getElementById("jamKembali").value = rowData[8];
}

function deleteRowData(button) {
    const row = button.parentElement.parentElement;
    const rowIndex = row.rowIndex - 1; 
    dataRows.splice(rowIndex, 1); 
    row.remove(); 

    updateRowNumbers();
}

function updateRowNumbers() {
    nomor = 1;
    const rows = dataBody.rows;
    for (let i = 0; i < rows.length; i++) {
        rows[i].cells[0].textContent = nomor++; 
    }
}

function printRow(button) {
    const row = button.parentElement.parentElement;

    const data = {
        No: row.cells[0].textContent,
        "Nama Peminjam": row.cells[1].textContent,
        Email: row.cells[2].textContent,
        Kelas: row.cells[3].textContent,
        "Nama Petugas": row.cells[4].textContent,
        "Barang Yang Dipinjam": row.cells[5].textContent,
        Tanggal: row.cells[6].textContent,
        "Jam Peminjaman": row.cells[7].textContent,
        "Jam Pengembalian": row.cells[8].textContent
    };

    let printContent = `
        <html>
            <head>
                <title>Cetak Data</title>
                <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css">
                <style>
                    @media print {
                        .print-btn {
                            display: none; /* Hilangkan tombol cetak saat mencetak */
                        }
                    }
                </style>
            </head>
            <body>
                <div class="container mt-4">
                    <h1>Data Peminjaman Barang</h1>
                    <table class="table table-bordered mt-3">
                        <tbody>
    `;

    for (const [key, value] of Object.entries(data)) {
        printContent += `
            <tr>
                <th>${key}</th>
                <td>${value}</td>
            </tr>
        `;
    }

    printContent += `
                        </tbody>
                    </table>
                    <button class="btn btn-primary mt-3 print-btn" onclick="window.print()">Cetak</button>
                </div>
            </body>
        </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
}
