import React from "react";

const Resultado = ({ media, status }) => {
  return (
    <div className="card text-center shadow p-3 mb-3 bg-body rounded">
      <div className="card-header">Resultado do aluno</div>
      <div className="card-body">
        <h5 className="card-title">Média: {media}%</h5>
        <h5
          className={
            status === "Aluno Aprovado" ? "text-success" : "text-danger"
          }
        >
          {status}
        </h5>
      </div>
    </div>
  );
};

export default Resultado;
