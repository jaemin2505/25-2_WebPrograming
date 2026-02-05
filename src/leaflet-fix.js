import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/img/marker.png",
  iconUrl: "/img/marker.png",
  shadowUrl: null,
});
