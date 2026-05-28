const tipo = document.getElementById("tipo");
const datosPolinomio = document.getElementById("datosPolinomio");
const datosTrigExp = document.getElementById("datosTrigExp");

tipo.addEventListener("change", function () {
  if (tipo.value === "polinomio") {
    datosPolinomio.classList.remove("oculto");
    datosTrigExp.classList.add("oculto");
  } else {
    datosPolinomio.classList.add("oculto");
    datosTrigExp.classList.remove("oculto");
  }
});

function formatoNumero(numero) {
  if (!Number.isFinite(numero)) return "0";
  if (Math.abs(numero) < 0.000001) return "0";
  return Number(numero.toFixed(3)).toString();
}

function latexNumero(numero) {
  return formatoNumero(numero);
}

function signoNumero(numero) {
  if (numero >= 0) {
    return `+ ${latexNumero(numero)}`;
  }
  return `- ${latexNumero(Math.abs(numero))}`;
}

function agregarPaso(textoLatex) {
  const pasos = document.getElementById("pasos");
  const li = document.createElement("li");
  li.innerHTML = textoLatex;
  pasos.appendChild(li);
}

function renderMath() {
  if (window.MathJax) {
    MathJax.typesetPromise();
  }
}

function validarNumero(valor, nombre) {
  if (valor === "" || isNaN(Number(valor))) {
    alert(`Ingresa un valor numérico para ${nombre}.`);
    return false;
  }
  return true;
}

function resolver() {
  const aInput = document.getElementById("a").value;
  const bInput = document.getElementById("b").value;
  const tipoEntrada = document.getElementById("tipo").value;

  if (!validarNumero(aInput, "el coeficiente de y'")) return;
  if (!validarNumero(bInput, "el coeficiente de y")) return;

  const a = Number(aInput);
  const b = Number(bInput);

  const ecuacion = document.getElementById("ecuacion");
  const homogenea = document.getElementById("homogenea");
  const pasos = document.getElementById("pasos");
  const resultado = document.getElementById("resultado");

  pasos.innerHTML = "";

  const discriminante = a * a - 4 * b;

  let gxLatex = "";
  let ycLatex = "";
  let raicesLatex = "";
  let propuestaLatex = "";
  let ypLatex = "";
  let solucionLatex = "";
  let aviso = "";

  let raiz1 = null;
  let raiz2 = null;

  agregarPaso(`Se parte de la ecuación diferencial lineal no homogénea: \\(y'' + ay' + by = g(x)\\).`);
  agregarPaso(`Con los datos ingresados: \\(a = ${latexNumero(a)}\\) y \\(b = ${latexNumero(b)}\\).`);
  agregarPaso(`Primero se resuelve la parte homogénea asociada: \\(y'' + ${latexNumero(a)}y' + ${latexNumero(b)}y = 0\\).`);
  agregarPaso(`Se plantea la ecuación auxiliar: \\(m^2 + ${latexNumero(a)}m + ${latexNumero(b)} = 0\\).`);
  agregarPaso(`Se calcula el discriminante: \\(\\Delta = a^2 - 4b = (${latexNumero(a)})^2 - 4(${latexNumero(b)}) = ${latexNumero(discriminante)}\\).`);

  if (discriminante > 0) {
    raiz1 = (-a + Math.sqrt(discriminante)) / 2;
    raiz2 = (-a - Math.sqrt(discriminante)) / 2;

    raicesLatex = `m_1 = ${latexNumero(raiz1)}, \\quad m_2 = ${latexNumero(raiz2)}`;
    ycLatex = `C_1e^{${latexNumero(raiz1)}x} + C_2e^{${latexNumero(raiz2)}x}`;

    agregarPaso(`Como \\(\\Delta > 0\\), existen dos raíces reales diferentes.`);
    agregarPaso(`Las raíces son: \\(${raicesLatex}\\).`);
    agregarPaso(`Por tanto, la solución complementaria es: \\(y_c = ${ycLatex}\\).`);
  } else if (discriminante === 0) {
    raiz1 = -a / 2;

    raicesLatex = `m = ${latexNumero(raiz1)}`;
    ycLatex = `C_1e^{${latexNumero(raiz1)}x} + C_2xe^{${latexNumero(raiz1)}x}`;

    agregarPaso(`Como \\(\\Delta = 0\\), existe una raíz real doble.`);
    agregarPaso(`La raíz es: \\(${raicesLatex}\\).`);
    agregarPaso(`Por tanto, la solución complementaria es: \\(y_c = ${ycLatex}\\).`);
  } else {
    const alpha = -a / 2;
    const beta = Math.sqrt(-discriminante) / 2;

    raicesLatex = `m = ${latexNumero(alpha)} \\pm ${latexNumero(beta)}i`;
    ycLatex = `e^{${latexNumero(alpha)}x}\\left(C_1\\cos(${latexNumero(beta)}x) + C_2\\sin(${latexNumero(beta)}x)\\right)`;

    agregarPaso(`Como \\(\\Delta < 0\\), existen raíces complejas conjugadas.`);
    agregarPaso(`Las raíces son: \\(${raicesLatex}\\).`);
    agregarPaso(`Por tanto, la solución complementaria es: \\(y_c = ${ycLatex}\\).`);
  }

  if (tipoEntrada === "polinomio") {
    const AInput = document.getElementById("A").value;
    const BInput = document.getElementById("B").value;
    const CInput = document.getElementById("C").value;

    if (!validarNumero(AInput, "A")) return;
    if (!validarNumero(BInput, "B")) return;
    if (!validarNumero(CInput, "C")) return;

    const A = Number(AInput);
    const B = Number(BInput);
    const C = Number(CInput);

    gxLatex = `${latexNumero(A)}x^2 ${signoNumero(B)}x ${signoNumero(C)}`;
    propuestaLatex = `y_p = px^2 + qx + r`;

    agregarPaso(`Se identifica que \\(g(x)\\) es un polinomio: \\(g(x) = ${gxLatex}\\).`);
    agregarPaso(`Como el polinomio es de grado 2, se propone: \\(${propuestaLatex}\\).`);
    agregarPaso(`Se calculan sus derivadas: \\(y_p' = 2px + q\\) y \\(y_p'' = 2p\\).`);
    agregarPaso(`Se sustituyen en la ecuación: \\(y_p'' + ay_p' + by_p = g(x)\\).`);
    agregarPaso(`Al sustituir: \\(2p + ${latexNumero(a)}(2px + q) + ${latexNumero(b)}(px^2 + qx + r) = ${gxLatex}\\).`);
    agregarPaso(`Se agrupan términos semejantes:`);
    agregarPaso(`\\(${latexNumero(b)}p x^2 + (2${latexNumero(a)}p + ${latexNumero(b)}q)x + (2p + ${latexNumero(a)}q + ${latexNumero(b)}r) = ${gxLatex}\\).`);

    if (Math.abs(b) < 0.000001) {
      aviso = `El caso \\(b = 0\\) puede requerir modificar la propuesta por resonancia con términos polinomiales. Para mantener el método claro, se muestra la estructura propuesta, pero no se calculan coeficientes automáticos en este caso.`;
      ypLatex = `y_p`;
      agregarPaso(aviso);
    } else {
      const p = A / b;
      const q = (B - 2 * a * p) / b;
      const r = (C - 2 * p - a * q) / b;

      agregarPaso(`Se igualan coeficientes:`);
      agregarPaso(`\\(${latexNumero(b)}p = ${latexNumero(A)}\\), entonces \\(p = ${latexNumero(p)}\\).`);
      agregarPaso(`\\(2${latexNumero(a)}p + ${latexNumero(b)}q = ${latexNumero(B)}\\), entonces \\(q = ${latexNumero(q)}\\).`);
      agregarPaso(`\\(2p + ${latexNumero(a)}q + ${latexNumero(b)}r = ${latexNumero(C)}\\), entonces \\(r = ${latexNumero(r)}\\).`);

      ypLatex = `${latexNumero(p)}x^2 ${signoNumero(q)}x ${signoNumero(r)}`;
      agregarPaso(`La solución particular obtenida es: \\(y_p = ${ypLatex}\\).`);
    }

    solucionLatex = `${ycLatex} + ${ypLatex}`;
  }

  if (tipoEntrada === "seno" || tipoEntrada === "coseno") {
    const kInput = document.getElementById("k").value;
    const nInput = document.getElementById("n").value;

    if (!validarNumero(kInput, "k")) return;
    if (!validarNumero(nInput, "n")) return;

    const k = Number(kInput);
    const n = Number(nInput);

    const P = b - n * n;
    const Q = a * n;
    const D = P * P + Q * Q;

    const esSeno = tipoEntrada === "seno";

    gxLatex = esSeno
      ? `${latexNumero(k)}\\sin(${latexNumero(n)}x)`
      : `${latexNumero(k)}\\cos(${latexNumero(n)}x)`;

    propuestaLatex = `y_p = M\\cos(${latexNumero(n)}x) + N\\sin(${latexNumero(n)}x)`;

    agregarPaso(`Se identifica que \\(g(x)\\) es trigonométrica: \\(g(x) = ${gxLatex}\\).`);
    agregarPaso(`Para este tipo de función se propone: \\(${propuestaLatex}\\).`);
    agregarPaso(`Se calculan las derivadas:`);
    agregarPaso(`\\(y_p' = -M${latexNumero(n)}\\sin(${latexNumero(n)}x) + N${latexNumero(n)}\\cos(${latexNumero(n)}x)\\).`);
    agregarPaso(`\\(y_p'' = -M${latexNumero(n * n)}\\cos(${latexNumero(n)}x) - N${latexNumero(n * n)}\\sin(${latexNumero(n)}x)\\).`);
    agregarPaso(`Se sustituyen en \\(y'' + ay' + by = g(x)\\) y se agrupan senos y cosenos.`);
    agregarPaso(`El sistema queda:`);
    agregarPaso(`\\((${latexNumero(P)})M + (${latexNumero(Q)})N = ${esSeno ? "0" : latexNumero(k)}\\).`);
    agregarPaso(`\\(-(${latexNumero(Q)})M + (${latexNumero(P)})N = ${esSeno ? latexNumero(k) : "0"}\\).`);

    if (Math.abs(D) < 0.000001) {
      aviso = `Se detecta resonancia trigonométrica. La propuesta debe multiplicarse por \\(x\\): \\(y_p = x(M\\cos(${latexNumero(n)}x) + N\\sin(${latexNumero(n)}x))\\).`;
      ypLatex = `x\\left(M\\cos(${latexNumero(n)}x) + N\\sin(${latexNumero(n)}x)\\right)`;
      agregarPaso(aviso);
    } else {
      let M;
      let N;

      if (esSeno) {
        M = (-Q * k) / D;
        N = (P * k) / D;
      } else {
        M = (P * k) / D;
        N = (Q * k) / D;
      }

      agregarPaso(`Se resuelve el sistema lineal sin usar una función automática de EDO.`);
      agregarPaso(`Se obtiene: \\(M = ${latexNumero(M)}\\) y \\(N = ${latexNumero(N)}\\).`);

      ypLatex = `${latexNumero(M)}\\cos(${latexNumero(n)}x) ${signoNumero(N)}\\sin(${latexNumero(n)}x)`;
      agregarPaso(`La solución particular obtenida es: \\(y_p = ${ypLatex}\\).`);
    }

    solucionLatex = `${ycLatex} + ${ypLatex}`;
  }

  if (tipoEntrada === "exponencial") {
    const kInput = document.getElementById("k").value;
    const rInput = document.getElementById("n").value;

    if (!validarNumero(kInput, "k")) return;
    if (!validarNumero(rInput, "r")) return;

    const k = Number(kInput);
    const r = Number(rInput);

    gxLatex = `${latexNumero(k)}e^{${latexNumero(r)}x}`;
    const operador = r * r + a * r + b;
    const derivadaOperador = 2 * r + a;

    agregarPaso(`Se identifica que \\(g(x)\\) es exponencial: \\(g(x) = ${gxLatex}\\).`);
    agregarPaso(`Se propone inicialmente: \\(y_p = Ae^{${latexNumero(r)}x}\\).`);
    agregarPaso(`Para verificar resonancia, se evalúa el polinomio auxiliar en \\(r\\):`);
    agregarPaso(`\\(L(r) = r^2 + ar + b = (${latexNumero(r)})^2 + ${latexNumero(a)}(${latexNumero(r)}) + ${latexNumero(b)} = ${latexNumero(operador)}\\).`);

    if (Math.abs(operador) > 0.000001) {
      const Acoef = k / operador;
      ypLatex = `${latexNumero(Acoef)}e^{${latexNumero(r)}x}`;

      agregarPaso(`Como \\(L(r) \\neq 0\\), no hay resonancia.`);
      agregarPaso(`Se sustituye \\(y_p = Ae^{${latexNumero(r)}x}\\) en la EDO.`);
      agregarPaso(`Entonces \\(A \\cdot L(r) = ${latexNumero(k)}\\).`);
      agregarPaso(`\\(A = \\frac{${latexNumero(k)}}{${latexNumero(operador)}} = ${latexNumero(Acoef)}\\).`);
      agregarPaso(`La solución particular obtenida es: \\(y_p = ${ypLatex}\\).`);
    } else {
      if (Math.abs(derivadaOperador) > 0.000001) {
        const Acoef = k / derivadaOperador;
        ypLatex = `${latexNumero(Acoef)}xe^{${latexNumero(r)}x}`;

        agregarPaso(`Como \\(L(r) = 0\\), hay resonancia simple.`);
        agregarPaso(`Por eso se multiplica la propuesta por \\(x\\): \\(y_p = Axe^{${latexNumero(r)}x}\\).`);
        agregarPaso(`Se usa \\(L'(r) = 2r + a = ${latexNumero(derivadaOperador)}\\).`);
        agregarPaso(`\\(A = \\frac{${latexNumero(k)}}{${latexNumero(derivadaOperador)}} = ${latexNumero(Acoef)}\\).`);
        agregarPaso(`La solución particular obtenida es: \\(y_p = ${ypLatex}\\).`);
      } else {
        const Acoef = k / 2;
        ypLatex = `${latexNumero(Acoef)}x^2e^{${latexNumero(r)}x}`;

        agregarPaso(`Como \\(L(r) = 0\\) y \\(L'(r) = 0\\), hay resonancia doble.`);
        agregarPaso(`Por eso se multiplica la propuesta por \\(x^2\\): \\(y_p = Ax^2e^{${latexNumero(r)}x}\\).`);
        agregarPaso(`Para raíz doble, el coeficiente cumple \\(2A = ${latexNumero(k)}\\).`);
        agregarPaso(`\\(A = ${latexNumero(Acoef)}\\).`);
        agregarPaso(`La solución particular obtenida es: \\(y_p = ${ypLatex}\\).`);
      }
    }

    solucionLatex = `${ycLatex} + ${ypLatex}`;
  }

  ecuacion.innerHTML = `
    \\[
      y'' + (${latexNumero(a)})y' + (${latexNumero(b)})y = ${gxLatex}
    \\]
  `;

  homogenea.innerHTML = `
    \\[
      m^2 + (${latexNumero(a)})m + (${latexNumero(b)}) = 0
    \\]
    \\[
      \\Delta = ${latexNumero(discriminante)}
    \\]
    \\[
      ${raicesLatex}
    \\]
    \\[
      y_c = ${ycLatex}
    \\]
  `;

  agregarPaso(`Finalmente, la solución general se expresa como: \\(y = y_c + y_p\\).`);

  resultado.innerHTML = `
    \\[
      y = ${solucionLatex}
    \\]
  `;

  renderMath();
}