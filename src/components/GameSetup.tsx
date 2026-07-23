import React, { useState } from 'react';
import {
  Users,
  Plus,
  Trash2,
  Pencil,
  Play,
  Clock,
  Award,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { ThemeSelector } from './ThemeSelector';
import { AvatarSelector } from './AvatarSelector';
import { AVAILABLE_AVATARS, PLAYER_COLORS } from '../types/game';
import type {
  CategorySelectionMode,
  TimerMode,
  VictoryCondition,
} from '../types/game';

export const GameSetup: React.FC = () => {
  const {
    players,
    settings,
    addPlayer,
    removePlayer,
    updatePlayer,
    updateSettings,
    startGame,
  } = useGame();

  const maxPlayers = PLAYER_COLORS.length;

  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState<number>(8);
  const [newAvatarId, setNewAvatarId] = useState<string>('astronaut');
  const [newColor, setNewColor] = useState<string>(PLAYER_COLORS[0]);
  const [showForm, setShowForm] = useState(false);

  const usedColors = players
    .filter((p) => p.id !== editingPlayerId)
    .map((p) => p.color);

  const handleOpenAddForm = () => {
    setEditingPlayerId(null);
    setNewName('');
    setNewAge(8);
    setNewAvatarId('astronaut');
    const firstUnused =
      PLAYER_COLORS.find((c) => !usedColors.includes(c)) || PLAYER_COLORS[0];
    setNewColor(firstUnused);
    setShowForm(true);
  };

  const handleOpenEditForm = (id: string) => {
    const player = players.find((p) => p.id === id);
    if (!player) return;
    setEditingPlayerId(id);
    setNewName(player.name);
    setNewAge(player.age);
    setNewAvatarId(player.avatarId);
    setNewColor(player.color);
    setShowForm(true);
  };

  const handleSavePlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    if (editingPlayerId) {
      updatePlayer(editingPlayerId, newName, newAge, newAvatarId, newColor);
    } else {
      addPlayer(newName, newAge, newAvatarId, newColor);
    }

    setEditingPlayerId(null);
    setNewName('');
    setShowForm(false);
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 p-4 sm:p-6">
      {/* Top Header */}
      <header className="flex flex-col items-center justify-between gap-4 border-b border-slate-700/60 pb-6 sm:flex-row">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Configuración de Partida (Trivial Multijugador)</span>
          </div>
          <h1 className="bg-gradient-to-r from-amber-300 via-pink-400 to-indigo-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Trivial por Edades
          </h1>
        </div>
        <ThemeSelector />
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Player Management */}
        <section className="space-y-6 rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 shadow-xl backdrop-blur-md lg:col-span-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-400" />
              <h2 className="text-xl font-bold text-slate-100">
                Jugadores ({players.length}/{maxPlayers})
              </h2>
            </div>
            {players.length < maxPlayers && !showForm && (
              <button
                onClick={handleOpenAddForm}
                className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500"
              >
                <Plus className="h-4 w-4" /> Añadir Jugador
              </button>
            )}
          </div>

          {/* Player List Cards */}
          <div className="space-y-3">
            {players.map((p, idx) => {
              const avatar =
                AVAILABLE_AVATARS.find((a) => a.id === p.avatarId) ||
                AVAILABLE_AVATARS[0];
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-900/60 p-4 shadow-inner transition hover:border-indigo-500/50"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      style={{ backgroundColor: p.color }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl shadow-md ring-2 ring-white/20"
                    >
                      {avatar.emoji}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-slate-100">
                          {p.name}
                        </span>
                        <span className="rounded-md bg-slate-700 px-2 py-0.5 text-xs font-semibold text-indigo-300">
                          {p.age >= 18 ? 'Adulto (18+)' : `${p.age} años`}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Jugador {idx + 1} • {avatar.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditForm(p.id)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-500/10 hover:text-indigo-300"
                      title="Editar jugador"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    {players.length > 1 && (
                      <button
                        onClick={() => removePlayer(p.id)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
                        title="Eliminar jugador"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add / Edit Player Drawer / Form */}
          {showForm && (
            <form
              onSubmit={handleSavePlayer}
              className="space-y-4 rounded-2xl border border-indigo-500/40 bg-slate-900/90 p-5 shadow-2xl"
            >
              <h3 className="flex items-center gap-2 text-sm font-bold text-indigo-300">
                {editingPlayerId ? (
                  <Pencil className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                {editingPlayerId ? 'Editar Jugador' : 'Añadir Nuevo Jugador'}
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Nombre
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ej. Carmen"
                    className="w-full rounded-xl border border-slate-600 bg-slate-800 px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    Edad o Categoría
                  </label>
                  <select
                    value={newAge}
                    onChange={(e) => setNewAge(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-600 bg-slate-800 px-3.5 py-2 text-sm text-slate-100 outline-none focus:border-indigo-500"
                  >
                    <option value={7}>6 - 7 años (Inicial)</option>
                    <option value={8}>8 - 9 años (Primaria Media)</option>
                    <option value={10}>10 - 11 años (Primaria Superior)</option>
                    <option value={13}>12 - 14 años (ESO)</option>
                    <option value={18}>Adulto (18+)</option>
                  </select>
                </div>
              </div>

              <AvatarSelector
                selectedAvatarId={newAvatarId}
                selectedColor={newColor}
                usedColors={usedColors}
                onSelectAvatar={setNewAvatarId}
                onSelectColor={setNewColor}
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingPlayerId(null);
                  }}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-indigo-500"
                >
                  {editingPlayerId ? 'Guardar Cambios' : 'Guardar Jugador'}
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Right Column: Game Rules Configuration */}
        <section className="space-y-6 rounded-2xl border border-slate-700/80 bg-slate-800/60 p-6 shadow-xl backdrop-blur-md lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-700 pb-3">
            <Sparkles className="h-5 w-5 text-amber-400" />
            <h2 className="text-xl font-bold text-slate-100">
              Reglas de la Partida
            </h2>
          </div>

          <div className="space-y-5">
            {/* Category Selection Mode */}
            <div>
              <label className="mb-2 block flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <HelpCircle className="h-4 w-4 text-indigo-400" /> Selección de
                Categoría
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'ruleta', label: 'Ruleta', icon: '🎰' },
                  { id: 'libre', label: 'Libre', icon: '🎯' },
                  { id: 'aleatorio', label: 'Azar', icon: '🎲' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() =>
                      updateSettings({
                        categoryMode: mode.id as CategorySelectionMode,
                      })
                    }
                    className={`flex flex-col items-center rounded-xl border p-3 text-xs font-semibold transition ${
                      settings.categoryMode === mode.id
                        ? 'border-indigo-500 bg-indigo-600/30 text-white shadow-md'
                        : 'border-slate-700 bg-slate-900/40 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <span className="mb-1 text-xl">{mode.icon}</span>
                    <span>{mode.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Timer Options */}
            <div>
              <label className="mb-2 block flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <Clock className="h-4 w-4 text-amber-400" /> Temporizador por
                Pregunta
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { seconds: 0, label: 'Sin tiempo' },
                  { seconds: 15, label: '15s' },
                  { seconds: 30, label: '30s' },
                  { seconds: 45, label: '45s' },
                ].map((t) => (
                  <button
                    key={t.seconds}
                    type="button"
                    onClick={() =>
                      updateSettings({ timerSeconds: t.seconds as TimerMode })
                    }
                    className={`rounded-xl border py-2 text-xs font-semibold transition ${
                      settings.timerSeconds === t.seconds
                        ? 'border-amber-500 bg-amber-500/20 text-amber-300 shadow-md'
                        : 'border-slate-700 bg-slate-900/40 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Victory Condition */}
            <div>
              <label className="mb-2 block flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <Award className="h-4 w-4 text-emerald-400" /> Condición de
                Victoria
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    id: 'quesitos',
                    label: '6 Quesitos / Estrellas',
                    icon: '🏆',
                  },
                  { id: 'rondas', label: '10 Rondas por Puntos', icon: '⏱️' },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() =>
                      updateSettings({
                        victoryCondition: v.id as VictoryCondition,
                      })
                    }
                    className={`flex items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition ${
                      settings.victoryCondition === v.id
                        ? 'border-emerald-500 bg-emerald-600/30 text-white shadow-md'
                        : 'border-slate-700 bg-slate-900/40 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <span className="text-lg">{v.icon}</span>
                    <span className="text-left">{v.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Big Action Button */}
          <button
            onClick={startGame}
            className="flex w-full transform items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 py-4 text-lg font-extrabold text-white shadow-xl shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:from-emerald-400 hover:to-indigo-500 active:translate-y-0"
          >
            <Play className="h-6 w-6 fill-current" /> ¡Empezar Partida!
          </button>
        </section>
      </div>
    </div>
  );
};
