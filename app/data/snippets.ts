import type { ProjectId } from "./showcase";

/**
 * A few lines of each project, taken from its repository and trimmed with
 * "…" where something is left out. The file is named in data/showcase.
 */
export const SNIPPETS: Record<ProjectId, string> = {
  tabs: `_schedule() {
  const { ctx, model } = this;
  const cpb = model.meter.cellsPerBar;
  while (this._nextTime < ctx.currentTime + LOOKAHEAD) {
    if (this.loop && this._nextCell >= this.loop.endBar * cpb) {
      this._nextCell = this.loop.startBar * cpb;
      // Entrenador de tempo: cada vuelta del bucle, un poco más rápido
      if (this.trainer && this.speed < this.trainer.target) {
        this.speed = Math.min(this.trainer.target, this.speed + this.trainer.step);
        this.onSpeedChange(this.speed);
      }
    }
    // Un temporizador frenado despierta tarde: los golpes pasados se
    // saltan en silencio, la banda nunca toca una ráfaga para alcanzar
    if (this._nextTime >= ctx.currentTime - LATE_TOLERANCE) {
      this._playCell(this._nextCell, this._nextTime);
    }
    this._marks.push({ time: this._nextTime, cell: this._nextCell, dur: this.cellDuration });
    this._nextCell += 1;
    this._nextTime += this.cellDuration;
  }
}`,
  salon: `export const isOverlap = (a: Interval, b: Interval, buffer: number = 0): boolean => {
  return a.start < (b.end + buffer) && (a.end + buffer) > b.start;
};

export const isSlotAvailable = (req: RequestPhases, occupied: any[], buffer: number = 0): boolean => {
  return !occupied.some(occ => {
    if (occ.status === "cancelled") return false;
    // …
    const isTotalBlock = occ.isTotalBlock || occ.type === "block" || occ.isManual;
    if (isTotalBlock) {
      const occInterval = { start: occStart, end: occEnd };
      if (isOverlap(req.p1, occInterval, buffer)) return true;
      if (req.p3 && isOverlap(req.p3, occInterval, buffer)) return true;
      if (req.p2 && isOverlap(req.p2, occInterval, buffer)) return true;
    }
    // …
  });
};`,

  recordatorios: `private async pull(token: string, context: SessionContext, forceFullPull = false) {
  // …
  const lastToken = effectiveFullPull ? '0' : safeLocalStorageGet(tokenKey) || '0';
  // … descarga solo lo que ha cambiado desde lastToken
  validatePullPayload(data, lastToken === '0');

  // Guardia anti-pérdida súbita: si un pull reduciría bruscamente
  // los datos locales, bloquear antes de tocar el store.
  const drop = detectSuddenDataDrop({ localTasks: state.tasks, /* … */ });
  if (drop) {
    if (!forceFullPull && lastToken !== '0') {
      await this.pull(token, context, true);
      return;
    }
    throw new SuddenDataDropError(drop.reason);
  }
  // …
}`,

  passwordmanager: `static async deriveKey(masterPassword: string, salt: Uint8Array): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw', bytesToArrayBuffer(stringToBytes(masterPassword)),
    { name: 'PBKDF2' }, false, ['deriveKey'],
  )
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: bytesToArrayBuffer(salt), iterations: PBKDF2_ITERATIONS, hash: PBKDF2_HASH },
    keyMaterial,
    { name: AES_ALGORITHM, length: AES_KEY_LENGTH_BITS },
    false, // extractable = false
    ['encrypt', 'decrypt'],
  )
}`,

  helen: `/** She says something is done. Without a tool behind it, it is not true. */
export const claimsDone = (text: string): boolean =>
  text.split(/(?<=[.!?…\\n])\\s*/).some((sentence) =>
    !sentence.includes('?') && /* … */ CLAIM.test(sentence));

for (let step = 0; step < MAX_STEPS; step += 1) {
  // …
  if (held && !claims) claims = claimsDone(held);
  if (held && !claims) yield* say(reply, held);
  contents.push(answer.content);

  if (!answer.calls.length) {
    if (claims && !corrected) {
      corrected = true;
      contents.push({ role: 'user', parts: [{ text: NOT_DONE }] });
      continue;
    }
    if (claims) yield* say(reply, 'Eso no lo he llegado a hacer. ¿Me lo dices de otra manera?');
    // …
    break;
  }
  // …
}`,

  regla: `// Los ciclos atípicos aislados pesan menos sin borrar el historial.
if (cycles.length >= 3 && !isIrregular) {
  const typical = cycles.filter(c => Math.abs(c.lengthDays - medianLength) <= 7);
  if (typical.length >= 2) calculationCycles = typical;
}
calculationCycles.forEach((c, idx) => {
  const weight = Math.pow(1.35, idx - calculationCycles.length + 1); // más peso a lo reciente
  weightedSum += c.lengthDays * weight;
  weightTotal += weight;
});
const ewmaCycle = weightTotal > 0 ? weightedSum / weightTotal : defaultCycle;
const blendWeight = Math.min(1.0, calculationCycles.length * 0.25);
const estimatedCycleLength = Math.round(((1 - blendWeight) * defaultCycle + blendWeight * ewmaCycle) * 10) / 10;`,

  "who-are-ya-backend": `export const getPlayers = async (req, res) => {
  try {
    const { name, team, position, number, nationality } = req.query;
    const filter = {};
    if (name) filter.name = { $regex: name, $options: 'i' };
    if (nationality) filter.nationality = { $regex: nationality, $options: 'i' };
    if (team) {
      const teamDoc = await Team.findOne({ name: { $regex: team, $options: 'i' } });
      if (teamDoc) filter.teamId = teamDoc._id;
      else return res.json([]);
    }
    if (position) filter.position = position;
    if (number) filter.number = Number(number);

    const players = await Player.find(filter)
      .populate('teamId', 'name')
      .populate('leagueId', 'name');
    res.json(players);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching players' });
  }
};`,

  rides24ofiziala: `public Eskaera createEskaera(User user, Ride ride, int nPlaces)
    throws RequestAlreadyExistException {
  db.getTransaction().begin();
  Bidaiari bidaiariDB = (Bidaiari) db.find(User.class, user.getEmail());
  Ride rideDB = db.find(Ride.class, ride.getRideNumber());
  Eskaera eskBerr = new Eskaera(EskaeraEgoera.PENDING, nPlaces, rideDB, bidaiariDB);
  // …
  if (exisDa) {
    db.getTransaction().rollback();
    throw new RequestAlreadyExistException();
  }
  rideDB.getEskaerenList().add(eskBerr);
  addAlert(new Alerta(rideDB.getDriver(), AlertMota.ESKAERA_EGIN));
  db.getTransaction().commit();
  return eskBerr;
}`,

  nutricion: `export async function POST(request: Request) {
  const signature = (await headers()).get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature" }, { status: 400 });
  }
  const rawBody = await request.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(rawBody, signature, requireStripeWebhookSecret());
  } catch (error) {
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }
  switch (event.type) {
    case "customer.subscription.updated":
      await upsertSubscription(event.data.object);
      break;
    // …
  }
}`,

  deportista: `const handleSave = async () => {
  setIsEditing(false);
  if (value === resolvedValue) return;

  const payload = { key: contentKey, status: "published" } as TablesInsert<'site_content'>;
  if (locale === 'es') payload.value_es = value;
  else if (locale === 'en') payload.value_en = value;
  else if (locale === 'eu') payload.value_eu = value;
  // …

  const { error } = await supabase.from("site_content").upsert(payload, { onConflict: "key" });
  if (error) {
    toast({ title: "Error al guardar", variant: "destructive" });
    setValue(resolvedValue);
  }
};`,

  eventos: `useFrame((_, delta) => {
  if (!groupRef.current) return;

  const dt = Math.min(delta, 0.045);
  scrollState.current = THREE.MathUtils.damp(
    scrollState.current,
    scrollState.target,
    profile.smoothing,
    dt
  );

  const t = THREE.MathUtils.clamp(scrollState.current, 0, 1);
  const cruise = THREE.MathUtils.smoothstep(t, 0, 0.64);
  const exit = THREE.MathUtils.smoothstep(t, 0.65, 1);
  // …
});`,

  disenadora: `const x = useMotionValue(0);
const y = useMotionValue(0);

const springConfig = { damping: 30, stiffness: 300, mass: 0.8 };
const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), springConfig);
const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), springConfig);

const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  if (!ref.current) return;
  const rect = ref.current.getBoundingClientRect();
  x.set((e.clientX - rect.left) / rect.width - 0.5);
  y.set((e.clientY - rect.top) / rect.height - 0.5);
};`,
};
