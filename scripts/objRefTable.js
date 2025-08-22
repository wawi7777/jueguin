const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.scrollto,
		C3.Behaviors.destroy,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.CreateObject,
		C3.Plugins.Sprite.Cnds.IsOutsideLayout
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{DesplazarHasta: 0},
	{DestruirFueraDeLaEscena: 0},
	{jugador: 0},
	{Sólido: 0},
	{plataforma: 0},
	{Cerebro: 0},
	{Sprite: 0},
	{Sprite2: 0}
];

self.InstanceType = {
	jugador: class extends self.ISpriteInstance {},
	plataforma: class extends self.ITiledBackgroundInstance {},
	Cerebro: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {}
}