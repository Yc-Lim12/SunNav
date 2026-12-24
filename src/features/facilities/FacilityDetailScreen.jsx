import React from "react";
import { Icon } from "../../components/Icon.jsx";
import { Btn, Card, CrowdBar, PhotoPlaceholder, ScreenHeader, StatusDot, Tag } from "../../components/ui.jsx";
import { trFacilityDesc } from "./facilityData.js";

export function FacilityDetailScreen({ theme, t, lang, goto, facility, onNavigate }) {
  if (!facility) {
    return (
      <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
        <ScreenHeader theme={theme} onBack={() => goto("facilities")} title={t("facilities")}/>
      </div>
    );
  }
  function statusLabel(s) {
    if (s === "open") return t("open");
    if (s === "closingSoon") return t("closingSoon");
    return t("closed");
  }
  function statusColor(s) {
    if (s === "open") return theme.good;
    if (s === "closingSoon") return theme.accent;
    return theme.sub;
  }
  return (
    <div style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, overflow: "auto", paddingBottom: 100 }}>
      <ScreenHeader theme={theme} onBack={() => goto("facilities")} title={facility.name}/>

      {/* Photo banner */}
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{ position: "relative" }}>
          <PhotoPlaceholder theme={theme} kind={facility.photo} w="100%" h={180}/>
          <div style={{
            position: "absolute", top: 10, right: 10,
            display: "inline-flex", alignItems: "center", gap: 5,
            background: `${theme.bg}E6`, backdropFilter: "blur(6px)",
            borderRadius: 999, padding: "5px 10px",
            fontSize: 11, fontWeight: 700, color: statusColor(facility.status),
          }}>
            <StatusDot color={statusColor(facility.status)} size={6}/> {statusLabel(facility.status)}
          </div>
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Title row */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: `${facility.color}1F`, color: facility.color, display: "grid", placeItems: "center", flexShrink: 0 }}>
            <Icon name={facility.icon} size={20}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: 18 }}>{facility.name}</div>
            <div style={{ fontSize: 13, color: theme.sub, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
              <Icon name="door" size={12}/> {facility.floor}
            </div>
          </div>
        </div>

        {/* Amenity tags */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
          {facility.power && <Tag theme={theme} icon="plug">{t("filterPower")}</Tag>}
          {facility.ac && <Tag theme={theme} icon="snow">{t("filterAC")}</Tag>}
          {facility.wifi && <Tag theme={theme} icon="wifi">{t("filterWifi")}</Tag>}
        </div>

        {/* Description */}
        <Card theme={theme} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: theme.sub, textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{t("aboutPlace")}</div>
          <div style={{ fontSize: 14, lineHeight: 1.6 }}>{trFacilityDesc(facility.id, lang)}</div>
        </Card>

        {/* Crowd level */}
        <Card theme={theme} style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{t("currentCrowdLevel")}</div>
            <CrowdBar level={facility.crowd} theme={theme}/>
          </div>
        </Card>

        {/* Navigate button */}
        <Btn theme={theme} full icon={<Icon name="compass" size={16}/>} onClick={() => onNavigate && onNavigate(facility.zone)}>
          {t("reserve")}
        </Btn>
      </div>
    </div>
  );
}
