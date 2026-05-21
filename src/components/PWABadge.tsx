import { useRegisterSW } from 'virtual:pwa-register/react';

function PWABadge() {
  // Definimos el tipo de 'r' (ServiceWorkerRegistration) y 'error' (Error)
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r: ServiceWorkerRegistration | undefined) {
      console.log('SW Registered:', r);
    },
    onRegisterError(error: Error) {
      console.log('SW registration error', error);
    },
  });

  // Aquí puedes poner un botón que aparezca solo si needRefresh es true
  if (!needRefresh) return null;

  return (
    <div style={{ padding: '10px', background: 'yellow' }}>
      <span>Nueva versión disponible. </span>
      <button onClick={() => updateServiceWorker(true)}>Recargar</button>
    </div>
  );
}

export default PWABadge;
