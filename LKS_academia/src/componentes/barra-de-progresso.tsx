type Propriedades = {
  percentual: number;
  rotulo: string;
};

export function BarraDeProgresso({ percentual, rotulo }: Propriedades) {
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-xs text-texto-suave">
        <span>{rotulo}</span>
        <span className={percentual === 100 ? "text-verde" : "text-ciano"}>{percentual}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={rotulo}
        aria-valuenow={percentual}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 overflow-hidden rounded-full bg-painel-claro"
      >
        <div
          className={`h-full rounded-full ${
            percentual === 100
              ? "bg-verde shadow-[0_0_10px_rgba(57,255,136,0.7)]"
              : "bg-gradient-to-r from-ciano to-magenta shadow-[0_0_10px_rgba(0,229,255,0.6)]"
          }`}
          style={{ width: `${percentual}%` }}
        />
      </div>
    </div>
  );
}
