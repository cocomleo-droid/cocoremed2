document.getElementById("formData").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.querySelector("input[name='nama']").value;
    const kelas = document.querySelector("input[name='kelas']").value;

    const umur = [...document.querySelectorAll("input[name='umur']:checked")]
        .map(el => el.value);

    const jk = document.querySelector("input[name='jk']:checked");

    const tingkat = [...document.querySelectorAll("input[name='tingkat']:checked")]
        .map(el => el.value);

    alert(
        "Nama: " + nama +
        "\nKelas: " + kelas +
        "\nUmur: " + umur.join(", ") +
        "\nJenis Kelamin: " + (jk ? jk.value : "-") +
        "\nTingkatan: " + tingkat.join(", ")
    );
});