fetch("./cars.json")
  .then((res) => res.json())
  .then((data) => {
    const cars = data.cars;
    const select = document.getElementById("carSelect");
    const modelField = document.getElementById("model");
    const priceField = document.getElementById("price");

    cars.forEach((car, index) => {
      const option = document.createElement("option");
      option.value = index;
      option.textContent = `${car.brand} ${car.model}`;
      select.append(option);
    });

    select.addEventListener("change", () => {
      const selectedCar = cars[select.value];
      modelField.textContent = `Тачка: ${selectedCar.brand} ${selectedCar.model}`;
      priceField.textContent = `Цена: ${selectedCar.price}$`;
    });
  });
