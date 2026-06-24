import React, { useEffect, useMemo, useState, useCallback } from "react";
import * as Icons from "lucide-react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { resources } from "../config/resources.js";
import {
  listResource,
  createResource,
  updateResource,
  deleteResource,
  buildListParams,
  listAll,
} from "../api/resources.js";
import DataTable from "../components/DataTable.jsx";
import Pagination from "../components/Pagination.jsx";
import Modal from "../components/Modal.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import FormField from "../components/FormField.jsx";

const emptyFormFor = (cfg) =>
  cfg.fields.reduce((acc, f) => ({ ...acc, [f.name]: "" }), {});

export default function ResourcePage({ resourceKey }) {
  const params = useParams();
  const key = resourceKey || params.resource;
  const cfg = resources[key];

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ totalPages: 1, totalDocs: 0 });
  const [keyword, setKeyword] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // refs cache: { resourceName: [docs...] }
  const refResourceNames = useMemo(
    () => [...new Set(cfg.fields.filter((f) => f.refResource).map((f) => f.refResource))],
    [cfg]
  );
  const [refData, setRefData] = useState({});
  const [refsLoading, setRefsLoading] = useState(true);

  const Icon = Icons[cfg.icon] || Icons.BookOpen;

  const loadRefs = useCallback(async () => {
    setRefsLoading(true);
    try {
      const entries = await Promise.all(
        refResourceNames.map(async (name) => {
          const refCfg = resources[name];
          const { data } = await listAll(name, refCfg?.populate);
          return [name, data?.data?.docs || []];
        })
      );
      setRefData(Object.fromEntries(entries));
    } catch (err) {
      // silently ignore — selects will just be empty
    } finally {
      setRefsLoading(false);
    }
  }, [refResourceNames]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = buildListParams({
        page,
        limit: 10,
        keyword,
        fields: cfg.searchFields,
        populate: cfg.populate,
        sort: "-createdAt",
      });
      const { data } = await listResource(cfg.endpoint, params);
      const d = data?.data || {};
      setRows(d.docs || []);
      setMeta({ totalPages: d.totalPages || 1, totalDocs: d.totalDocs || 0 });
    } catch (err) {
      toast.error(err?.response?.data?.message || `Could not load ${cfg.label.toLowerCase()}`);
    } finally {
      setLoading(false);
    }
  }, [cfg, page, keyword]);

  useEffect(() => {
    setPage(1);
    setKeyword("");
  }, [key]);

  useEffect(() => {
    loadRefs();
  }, [loadRefs]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyFormFor(cfg));
    setErrors({});
    setModalOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    const initial = {};
    cfg.fields.forEach((f) => {
      const v = row[f.name];
      if (f.type === "select" && v && typeof v === "object") initial[f.name] = v._id;
      else if (f.name === "password") initial[f.name] = "";
      else initial[f.name] = v ?? "";
    });
    setForm(initial);
    setErrors({});
    setModalOpen(true);
  };

  const handleChange = (name, value) => {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      // reset dependent fields when a parent select changes
      cfg.fields.forEach((f) => {
        if (f.dependsOnField === name) next[f.name] = "";
      });
      return next;
    });
  };

  const validate = () => {
    const errs = {};
    cfg.fields.forEach((f) => {
      if (f.required) {
        const isOptionalPasswordOnUpdate = f.name === "password" && editing && f.hideOnUpdateOptional;
        if (!form[f.name] && !isOptionalPasswordOnUpdate) {
          errs[f.name] = `${f.label} is required`;
        }
      }
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = { ...form };
      if (payload.password === "" && editing) delete payload.password;
      cfg.fields.forEach((f) => {
        if (f.type === "number" && payload[f.name] !== "" && payload[f.name] != null) {
          payload[f.name] = Number(payload[f.name]);
        }
      });

      if (editing) {
        await updateResource(cfg.endpoint, editing._id, payload);
        toast.success(`${cfg.singular} updated`);
      } else {
        await createResource(cfg.endpoint, payload);
        toast.success(`${cfg.singular} added to the catalog`);
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteResource(cfg.endpoint, deleteTarget._id);
      toast.success(`${cfg.singular} removed`);
      setDeleteTarget(null);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not remove this entry");
    } finally {
      setDeleting(false);
    }
  };

  const optionsFor = (field) => {
    if (field.options) return field.options;
    if (!field.refResource) return [];
    let list = refData[field.refResource] || [];
    if (field.dependsOnField) {
      const parentVal = form[field.dependsOnField];
      list = list.filter((item) => {
        const itemParent = item[field.dependsOnField];
        const parentId = typeof itemParent === "object" ? itemParent?._id : itemParent;
        return parentVal && parentId === parentVal;
      });
    }
    return list.map((item) => ({
      value: item._id,
      label: String(item[field.refLabel] ?? item._id),
    }));
  };

  return (
    <div className="animate-fadeUp">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-md bg-forest/10 flex items-center justify-center shrink-0 mt-0.5">
            <Icon className="w-5.5 h-5.5 text-forest" strokeWidth={1.7} />
          </div>
          <div>
            <h1 className="font-display text-2xl text-ink">{cfg.label}</h1>
            <p className="text-sm text-ink/50 mt-0.5 max-w-md">{cfg.description}</p>
          </div>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-forest text-paper px-4 py-2.5 rounded-md text-sm font-medium hover:bg-forest2 transition-colors shrink-0"
        >
          <Icons.Plus className="w-4 h-4" />
          New {cfg.singular}
        </button>
      </div>

      {cfg.searchFields?.length > 0 && (
        <div className="relative mb-4 max-w-sm">
          <Icons.Search className="w-4 h-4 text-ink/35 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${cfg.label.toLowerCase()}…`}
            className="w-full rounded-md border border-line bg-white/70 pl-9 pr-3 py-2 text-sm placeholder:text-ink/35"
          />
        </div>
      )}

      <DataTable
        columns={cfg.columns}
        rows={rows}
        loading={loading}
        onEdit={openEdit}
        onDelete={setDeleteTarget}
        accent={cfg.accent}
        emptyLabel={cfg.label.toLowerCase()}
      />

      <Pagination
        page={page}
        totalPages={meta.totalPages}
        totalDocs={meta.totalDocs}
        onChange={setPage}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${cfg.singular}` : `New ${cfg.singular}`}
        subtitle={editing ? `Updating an existing catalog entry` : `Add a new entry to the ${cfg.label.toLowerCase()} drawer`}
      >
        <form onSubmit={handleSave} className="space-y-4">
          {cfg.fields.map((f) => {
            if (f.name === "password" && editing) {
              return (
                <FormField
                  key={f.name}
                  field={{ ...f, required: false, placeholder: "Leave blank to keep current password" }}
                  value={form[f.name]}
                  onChange={handleChange}
                  error={errors[f.name]}
                />
              );
            }
            const disabled = !!f.dependsOnField && !form[f.dependsOnField];
            return (
              <FormField
                key={f.name}
                field={f}
                value={form[f.name]}
                onChange={handleChange}
                options={optionsFor(f)}
                error={errors[f.name]}
                disabled={disabled || refsLoading}
              />
            );
          })}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-sm rounded-md text-ink/70 hover:bg-ink/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 text-sm rounded-md bg-forest text-paper hover:bg-forest2 transition-colors disabled:opacity-60"
            >
              {saving ? "Saving…" : editing ? "Save changes" : `Add ${cfg.singular}`}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title={`Remove this ${cfg.singular.toLowerCase()}?`}
        message="This will permanently remove the entry from the catalog. This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
