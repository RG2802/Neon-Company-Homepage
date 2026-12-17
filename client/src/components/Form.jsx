import { useState } from 'react';
import Icon from './Icon.jsx';

/**
 * Generic form driven by a field list.
 * field: { name, label, type?, options?, placeholder?, required?, span?, default? }
 * types: text (default), email, tel, textarea, select, segment
 */
export default function Form({
  idPrefix,
  fields,
  initial = {},
  submit,
  submitLabel,
  successTitle = 'Thank you',
  successText,
  compact = false,
}) {
  // Starting values: prefill first, then the field's own default, then empty.
  const startValues = () => {
    const v = {};
    fields.forEach((f) => (v[f.name] = initial[f.name] ?? f.default ?? ''));
    return v;
  };
  const [values, setValues] = useState(startValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [topError, setTopError] = useState('');
  const [reference, setReference] = useState('');

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const validateLocal = () => {
    const e = {};
    fields.forEach((f) => {
      if (f.required && !String(values[f.name] || '').trim()) e[f.name] = `${f.label} is required.`;
    });
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setTopError('');
    const local = validateLocal();
    if (Object.keys(local).length) {
      setErrors(local);
      const first = Object.keys(local)[0];
      document.getElementById(`${idPrefix}-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    const res = await submit(values);
    if (res.ok) {
      setReference(res.reference || '');
      setStatus('done');
    } else {
      setErrors(res.errors || {});
      setTopError(Object.keys(res.errors || {}).length ? 'Please check the highlighted fields.' : res.error);
      setStatus('idle');
    }
  };

  if (status === 'done') {
    return (
      <div className="form-success" role="status">
        <div className="form-success__icon"><Icon name="CheckCircle2" size={34} /></div>
        <h4>{successTitle}</h4>
        <p>{successText}</p>
        {reference && <p className="form-success__ref">Reference: <strong>{reference}</strong></p>}
        <button type="button" className="btn btn--ghost" onClick={() => { setStatus('idle'); setErrors({}); setValues(startValues()); }}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        {fields.map((f) => {
          const id = `${idPrefix}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            value: values[f.name],
            'aria-invalid': err ? 'true' : undefined,
            'aria-describedby': err ? `${id}-err` : undefined,
          };
          return (
            <div key={f.name} className={`field ${f.span === 2 ? 'field--wide' : ''} ${err ? 'field--error' : ''}`}>
              {f.type === 'segment' ? (
                <>
                  <span className="field__label" id={`${id}-lbl`}>{f.label}</span>
                  <div className="segment" role="radiogroup" aria-labelledby={`${id}-lbl`}>
                    {f.options.map((o) => (
                      <button
                        key={o.value}
                        id={o === f.options[0] ? id : undefined}
                        type="button"
                        role="radio"
                        aria-checked={values[f.name] === o.value}
                        className={values[f.name] === o.value ? 'is-active' : ''}
                        onClick={() => set(f.name, o.value)}
                      >
                        {o.icon && <Icon name={o.icon} size={16} />} {o.label}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <label className="field__label" htmlFor={id}>
                    {f.label}{f.required && <span aria-hidden="true"> *</span>}
                  </label>
                  {f.type === 'textarea' ? (
                    <textarea {...common} rows={f.rows || 4} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
                  ) : f.type === 'select' ? (
                    <select {...common} onChange={(e) => set(f.name, e.target.value)}>
                      <option value="">Select...</option>
                      {f.options.map((o) => (
                        <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
                      ))}
                    </select>
                  ) : (
                    <input {...common} type={f.type || 'text'} placeholder={f.placeholder} autoComplete={f.autoComplete} onChange={(e) => set(f.name, e.target.value)} />
                  )}
                </>
              )}
              {err && <span className="field__error" id={`${id}-err`}>{err}</span>}
            </div>
          );
        })}
      </div>

      {/* Honeypot field, hidden from people. Bots tend to fill it in. */}
      <div className="hp" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" name="website" value={values.website || ''} onChange={(e) => set('website', e.target.value)} /></label>
      </div>

      {topError && <p className="form__error" role="alert"><Icon name="AlertCircle" size={16} /> {topError}</p>}

      <button className="btn btn--primary btn--block" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? (<><Icon name="Loader2" size={18} className="spin" /> Sending...</>) : (<>{submitLabel} <Icon name="ArrowRight" size={18} /></>)}
      </button>
    </form>
  );
}
