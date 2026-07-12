const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, Upload } from "lucide-react";

import Nav from "@/components/Nav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES } from "@/lib/business";

const EMPTY = {
  name: "", category: "cumpleanos", price: "", description: "",
  main_flowers: "", foliage: "", technique: "", care_instructions: "",
  image_url: "", stock_status: "disponible"
};

export default function Admin() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setItems(await db.entities.Bouquet.list("-created_date"));
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY); setEditId(null); setOpen(true); };
  const openEdit = (b) => {
    setForm({
      ...b,
      price: b.price ?? "",
      main_flowers: (b.main_flowers || []).join(", "),
      foliage: (b.foliage || []).join(", "),
      care_instructions: (b.care_instructions || []).join("\n")
    });
    setEditId(b.id);
    setOpen(true);
  };

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await db.integrations.Core.UploadFile({ file });
    setForm((f) => ({ ...f, image_url: file_url }));
    setUploading(false);
  };

  const save = async () => {
    setSaving(true);
    const payload = {
      name: form.name,
      category: form.category,
      price: parseFloat(form.price) || 0,
      description: form.description,
      main_flowers: form.main_flowers.split(",").map((s) => s.trim()).filter(Boolean),
      foliage: form.foliage.split(",").map((s) => s.trim()).filter(Boolean),
      technique: form.technique,
      care_instructions: form.care_instructions.split("\n").map((s) => s.trim()).filter(Boolean),
      image_url: form.image_url,
      stock_status: form.stock_status
    };
    if (editId) await db.entities.Bouquet.update(editId, payload);
    else await db.entities.Bouquet.create(payload);
    setSaving(false);
    setOpen(false);
    load();
  };

  const remove = async (id) => {
    if (!confirm("¿Eliminar este ramo?")) return;
    await db.entities.Bouquet.delete(id);
    load();
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <Nav />
      <div className="pt-40 pb-32 px-6 md:px-12 max-w-[110rem] mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#1A3C34]/60 hover:text-[#2EC4B6] mb-8"><ArrowLeft className="w-4 h-4" /> Volver al inicio</Link>
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-12">
          <div>
            <span className="text-[#2EC4B6] uppercase tracking-widest text-sm">Panel de empleados</span>
            <h1 className="serif text-5xl mt-3">Gestión del catálogo</h1>
          </div>
          <Button onClick={openNew} className="bg-[#1A3C34] hover:bg-[#2EC4B6] rounded-full px-6"><Plus className="w-4 h-4 mr-2" /> Nuevo ramo</Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-32"><div className="w-8 h-8 border-4 border-[#1A3C34]/20 border-t-[#2EC4B6] rounded-full animate-spin" /></div>
        ) : items.length === 0 ? (
          <p className="text-[#1A3C34]/60 py-16 text-center">Aún no hay ramos. Crea el primero con "Nuevo ramo".</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((b) => (
              <div key={b.id} className="bg-white rounded-2xl border border-[#1A3C34]/10 overflow-hidden">
                <div className="h-48 bg-[#1A3C34]/5">
                  {b.image_url && <img src={b.image_url} alt={b.name} className="w-full h-full object-cover" />}
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="serif text-xl">{b.name}</h3>
                      <p className="text-xs uppercase tracking-widest text-[#2EC4B6]">{CATEGORIES.find((c) => c.slug === b.category)?.name}</p>
                    </div>
                    <span className="font-medium">{b.price?.toFixed(2)} €</span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" onClick={() => openEdit(b)} className="flex-1"><Pencil className="w-3 h-3 mr-1" /> Editar</Button>
                    <Button variant="outline" size="sm" onClick={() => remove(b.id)} className="text-red-500 hover:text-red-600"><Trash2 className="w-3 h-3" /></Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="serif text-2xl">{editId ? "Editar ramo" : "Nuevo ramo"}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <Field label="Nombre"><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Categoría">
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => <SelectItem key={c.slug} value={c.slug}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Precio (€)"><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></Field>
            </div>
            <Field label="Estado">
              <Select value={form.stock_status} onValueChange={(v) => setForm({ ...form, stock_status: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="disponible">Disponible</SelectItem>
                  <SelectItem value="temporada">De temporada</SelectItem>
                  <SelectItem value="agotado">Agotado</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Fotografía">
              <div className="flex items-center gap-4">
                {form.image_url && <img src={form.image_url} alt="preview" className="w-16 h-16 object-cover rounded-lg" />}
                <label className="flex items-center gap-2 cursor-pointer text-sm border rounded-lg px-4 py-2 hover:border-[#2EC4B6]">
                  <Upload className="w-4 h-4" /> {uploading ? "Subiendo..." : "Subir imagen"}
                  <input type="file" accept="image/*" className="hidden" onChange={upload} />
                </label>
              </div>
            </Field>
            <Field label="Descripción"><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
            <Field label="Flores principales (separadas por comas)"><Input value={form.main_flowers} onChange={(e) => setForm({ ...form, main_flowers: e.target.value })} /></Field>
            <Field label="Verdes / follaje (separados por comas)"><Input value={form.foliage} onChange={(e) => setForm({ ...form, foliage: e.target.value })} /></Field>
            <Field label="Técnica de montaje"><Input value={form.technique} onChange={(e) => setForm({ ...form, technique: e.target.value })} /></Field>
            <Field label="Cuidados (uno por línea)"><Textarea value={form.care_instructions} onChange={(e) => setForm({ ...form, care_instructions: e.target.value })} /></Field>
            <Button onClick={save} disabled={saving || !form.name} className="w-full bg-[#1A3C34] hover:bg-[#2EC4B6] rounded-full">{saving ? "Guardando..." : "Guardar ramo"}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-widest text-[#1A3C34]/60">{label}</Label>
      {children}
    </div>
  );
}