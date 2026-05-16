import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ACCENTS } from './constants/theme';
import { ALL_SOURCES } from './constants/sources';
import { startOAuth, exchangeOAuthCode, fetchSourceData, generatePersonas } from './lib/api';
import Header from './components/Header';
import CredModal from './components/CredModal';
import Progress from './components/Progress';
import ConnectStep from './steps/ConnectStep';
import ConfigureStep from './steps/ConfigureStep';
import GenerateStep from './steps/GenerateStep';
import ReviewStep from './steps/ReviewStep';

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  // ── state ──
  const [step, setStep] = useState(0);
  const [conn, setConn] = useState({});       // { sourceId: true }
  const [creds, setCreds] = useState({});      // { sourceId: { field: val } }
  const [tokens, setTokens] = useState({});    // { sourceId: { accessToken, ... } }
  const [modal, setModal] = useState(null);
  const [personas, setPersonas] = useState([]);
  const [busy, setBusy] = useState(false);
  const [pct, setPct] = useState(0);
  const [label, setLabel] = useState('');
  const [err, setErr] = useState(null);
  const [pubName, setPubName] = useState('The Haitian Times');
  const [numP, setNumP] = useState(3);
  const [focus, setFocus] = useState(
    'Diaspora audience with diverse ancestral backgrounds and non-Haitian allies who care about Haiti'
  );

  const activeIds = Object.keys(conn).filter(k => conn[k]);

  // ── Handle OAuth callback ──
  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    if (code && state) {
      // Parse the provider from state (format: "provider:randomstring")
      const provider = state.split(':')[0];
      if (provider) {
        const redirectUri = `${window.location.origin}/`;
        exchangeOAuthCode(provider, code, state, redirectUri)
          .then(result => {
            setTokens(t => ({ ...t, [provider]: result }));
            setConn(c => ({ ...c, [provider]: true }));
          })
          .catch(e => console.error('OAuth exchange failed:', e));
      }
      // Clear the URL params
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  // ── Source management ──
  function toggleSrc(id) {
    const cfg = ALL_SOURCES[id];
    if (conn[id]) {
      setConn(c => ({ ...c, [id]: false }));
      return;
    }
    if (cfg?.authType === 'oauth') {
      // Start OAuth flow — redirect to provider
      const redirectUri = `${window.location.origin}/`;
      startOAuth(cfg.oauthProvider || id, redirectUri)
        .then(({ authUrl }) => {
          window.location.href = authUrl;
        })
        .catch(e => {
          console.error('OAuth start failed:', e);
          // Fall back to modal for manual entry
          setModal(id);
        });
      return;
    }
    setModal(id);
  }

  function saveCred(id, vals) {
    if (!vals) {
      setCreds(c => { const n = { ...c }; delete n[id]; return n; });
      setConn(c => ({ ...c, [id]: false }));
    } else {
      setCreds(c => ({ ...c, [id]: vals }));
      setConn(c => ({ ...c, [id]: true }));
    }
    setModal(null);
  }

  // ── Generate personas via serverless function ──
  async function generate() {
    setErr(null);
    setBusy(true);
    setPct(0);

    const stages = [
      [10, 'Inventorying connected sources…'],
      [20, 'Fetching audience data from connected sources…'],
      [40, 'Analyzing content patterns…'],
      [55, 'Identifying reader segments…'],
      [70, 'Drafting archetypes with Claude…'],
      [84, 'Writing persona stories…'],
      [93, 'Calibrating audience shares…'],
      [98, 'Finalizing profiles…'],
    ];

    try {
      // Phase 1: Fetch real data from connected OAuth sources
      let audienceData = {};
      const oauthSources = activeIds.filter(id => tokens[id]);

      if (oauthSources.length > 0) {
        setLabel('Fetching audience data from connected sources…');
        setPct(10);

        for (const sourceId of oauthSources) {
          try {
            const data = await fetchSourceData(sourceId, tokens[sourceId]);
            audienceData[sourceId] = data;
          } catch (e) {
            console.warn(`Failed to fetch data from ${sourceId}:`, e);
          }
        }
        setPct(30);
      }

      // Phase 2: Generate personas with Claude (via serverless function)
      for (const [p, l] of stages.slice(oauthSources.length > 0 ? 3 : 0)) {
        setLabel(l);
        setPct(p);
        await new Promise(r => setTimeout(r, 400 + Math.random() * 250));
      }

      const result = await generatePersonas({
        publicationName: pubName,
        numPersonas: numP,
        focusBrief: focus,
        connectedSources: activeIds.map(id => ALL_SOURCES[id]?.label).filter(Boolean),
        audienceData,
      });

      if (!result.personas || result.personas.length === 0) {
        throw new Error('No personas returned. Please try again.');
      }

      setPersonas(
        result.personas.map((p, i) => ({
          ...p,
          colorAccent: ACCENTS[i % ACCENTS.length],
          sources: activeIds.slice(0, 4),
        }))
      );
      setPct(100);
      setLabel('Done!');
      await new Promise(r => setTimeout(r, 300));
      setStep(3);
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  function handleReset() {
    setPersonas([]);
    setStep(0);
    setErr(null);
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F7F3EC', fontFamily: 'Georgia,serif' }}>
      {busy && <Progress pct={pct} label={label} />}
      {modal && (
        <CredModal
          id={modal}
          cfg={ALL_SOURCES[modal]}
          saved={creds[modal] || {}}
          onSave={v => saveCred(modal, v)}
          onClose={() => setModal(null)}
        />
      )}

      <Header
        step={step}
        setStep={setStep}
        activeCount={activeIds.length}
        personas={personas}
        onReset={handleReset}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '30px 26px' }}>
        {step === 0 && (
          <ConnectStep
            conn={conn}
            onToggle={toggleSrc}
            activeIds={activeIds}
            onNext={() => setStep(1)}
          />
        )}
        {step === 1 && (
          <ConfigureStep
            pubName={pubName}
            setPubName={setPubName}
            numP={numP}
            setNumP={setNumP}
            focus={focus}
            setFocus={setFocus}
            onBack={() => setStep(0)}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <GenerateStep
            pubName={pubName}
            numP={numP}
            activeIds={activeIds}
            err={err}
            onGenerate={generate}
          />
        )}
        {step === 3 && personas.length > 0 && (
          <ReviewStep personas={personas} pubName={pubName} />
        )}
      </div>
    </div>
  );
}
