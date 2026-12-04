import { useState } from 'react'
import NotePyramid, { noteImg } from '../components/NotePyramid'
import type { Product } from '../lib/types'

type Pyr = NonNullable<Product['pyramid']>
const KEYS = ['top', 'heart', 'base'] as const
const TITLES = ['Saída', 'Corpo', 'Fundo']
const HINTS = ['O que sente nos primeiros minutos', 'O que aparece algumas horas depois', 'O que fica na pele']
const PHOTOS = [1, 2, 3] // fotos que cabem em cada camada da pirâmide
// Ingredientes que têm foto na loja (o resto aparece só com o nome)
export const INGREDIENTES = ['Açafrão', 'Âmbar', 'Baunilha', 'Bergamota', 'Canela', 'Caramelo', 'Cardamomo', 'Cedro', 'Chantilly', 'Chocolate amargo', 'Coco', 'Flor de laranjeira', 'Framboesa', 'Gengibre', 'Hortelã', 'Íris', 'Jasmim', 'Lavanda', 'Leite', 'Lichia', 'Limão', 'Maçã', 'Manga', 'Maracujá', 'Marshmallow', 'Mel', 'Morango', 'Neroli', 'Noz-moscada', 'Orquídea', 'Patchouli', 'Pera', 'Pêssego', 'Praliné', 'Rosa', 'Tabaco', 'Tangerina', 'Toranja']

export const emptyPyr = (): Pyr => ({ top: [], heart: [], base: [] })
export const notesOf = (p: Pyr) => [...new Set([...p.top, ...p.heart, ...p.base])]

/** Monta a pirâmide do perfume escolhendo ingredientes (com foto) por camada; mostra como vai aparecer na loja. */
export default function PyramidEditor({ id, value, onChange }: { id: string; value: Pyr; onChange: (v: Pyr) => void }) {
  const [txt, setTxt] = useState(['', '', ''])
  const add = (i: number, n: string) => {
    const name = n.trim().slice(0, 40); if (!name) return
    const k = KEYS[i]; if (value[k].some(x => x.toLowerCase() === name.toLowerCase())) return
    onChange({ ...value, [k]: [...value[k], name] })
  }
  const del = (i: number, n: string) => onChange({ ...value, [KEYS[i]]: value[KEYS[i]].filter(x => x !== n) })
  const move = (i: number, n: string, d: -1 | 1) => { const a = [...value[KEYS[i]]], j = a.indexOf(n) + d; if (j < 0 || j >= a.length) return; [a[j - d], a[j]] = [a[j], a[j - d]]; onChange({ ...value, [KEYS[i]]: a }) }
  const any = notesOf(value).length > 0
  return (
    <div className="pyr-ed">
      <p className="pyr-ttl">Pirâmide olfativa</p>
      <p className="muted">Escolha os ingredientes de cada camada. Os que têm foto aparecem na pirâmide do site igual aos outros perfumes.</p>
      <div className="pyr-cols">
        {KEYS.map((k, i) => (
          <div className="pyr-col" key={k}>
            <b>{TITLES[i]}</b><small>{HINTS[i]}</small>
            <ul>
              {value[k].map((n, j) => (
                <li key={n} className={j < PHOTOS[i] && noteImg(n) ? 'ph' : ''}>
                  {noteImg(n) ? <img src={noteImg(n)} alt="" draggable={false} /> : <i />}
                  <span>{n}</span>
                  <button type="button" aria-label={`Subir ${n}`} onClick={() => move(i, n, -1)} disabled={j === 0}>↑</button>
                  <button type="button" aria-label={`Remover ${n}`} onClick={() => del(i, n)}>✕</button>
                </li>
              ))}
              {!value[k].length && <li className="none">Nenhum ingrediente</li>}
            </ul>
            <select value="" onChange={e => { add(i, e.target.value); e.target.value = '' }} aria-label={`Adicionar em ${TITLES[i]}`}>
              <option value="">+ Ingrediente</option>
              {INGREDIENTES.filter(n => !value[k].includes(n)).map(n => <option key={n}>{n}</option>)}
            </select>
            <div className="pyr-own">
              <input value={txt[i]} placeholder="Outro" maxLength={40} onChange={e => setTxt(t => t.map((x, j) => (j === i ? e.target.value : x)))} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(i, txt[i]); setTxt(t => t.map((x, j) => (j === i ? '' : x))) } }} />
              <button type="button" onClick={() => { add(i, txt[i]); setTxt(t => t.map((x, j) => (j === i ? '' : x))) }}>Adicionar</button>
            </div>
          </div>
        ))}
      </div>
      <p className="muted">Na pirâmide cabem {PHOTOS[0]} foto em Saída, {PHOTOS[1]} em Corpo e {PHOTOS[2]} em Fundo (as marcadas em verde). Use ↑ para escolher quais. Ingrediente em "Outro" aparece só com o nome.</p>
      {any && <div className="pyr-prev"><small>Como vai aparecer na loja</small><NotePyramid p={{ id: id || 'novo', notes: notesOf(value), pyramid: value }} /></div>}
    </div>
  )
}
