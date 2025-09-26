const h = document.querySelector("header");
h.style.color = "rgb(200,30,60)";
export class NumberHandler {
    _x;
    _y;
    constructor(a, b) {
        this._x = a;
        this._y = b;
    }
    get x() {
        return this._x;
    }
    ;
    set x(v) {
        if (v > 0)
            this.x = v;
    }
    get y() {
        return this._y;
    }
    static help() {
        console.log("Összeadás: +, kivonás: -, szorzás: *, osztás /");
    }
    sum() {
        return this._x + this._y;
    }
    subtraction() {
        return this._x - this._y;
    }
    multiply() {
        return this._x * this._y;
    }
    division() {
        return this._x / this._y !== 0 ? this.y : 1;
    }
}
const numberObj = new NumberHandler(5, 9);
numberObj.x = 100;
console.log(numberObj.x);
console.log(numberObj.division(), numberObj.multiply(), numberObj.subtraction(), numberObj.sum());
//# sourceMappingURL=app.js.map