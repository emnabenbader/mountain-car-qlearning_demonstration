"""Export the measured results and one trained agent to website/data.js.

Run from the repository root:  python website/build_data.py
"""
import json
from pathlib import Path
import numpy as np
import pandas as pd

R = Path("results")


def scores(tag):
    d = pd.read_csv(R / f"{tag}_eval.csv")
    return [round(v, 2) for v in d[d.tag == tag].sort_values("seed").eval_mean]


def curve(tag, step=100):
    d = pd.read_csv(R / f"{tag}_train.csv", usecols=["tag", "episode", "reward"])
    m = d[d.tag == tag].groupby("episode").reward.mean()
    m = m.groupby(m.index // step).mean()          # mean of each block of 100 episodes
    return [round(v, 1) for v in m]


z = np.load(R / "policy_agent_seed0.npz")          # 30 bins, 15 000 episodes, seed 0
h = pd.read_csv(R / "hyperparam_summary.csv")
b = pd.read_csv(R / "bins_summary.csv")
data = {
    "q": np.round(z["q"], 4).tolist(),
    "visited": (z["visits"] > 0).astype(int).tolist(),
    "baseline": scores("baseline"), "final": scores("final"), "paper": scores("paper_like"),
    "curveFinal": curve("final"), "curvePaper": curve("paper_like"),
    "settings": {p: [[r.value, r.eval_mean_mean, r.eval_mean_std, r.success_rate_mean] for r in g.itertuples()]
                 for p, g in h.groupby("parameter")},
    "bins": [[int(r.n_bins), int(r.episodes), r.eval_mean, r.eval_std, r.success_rate] for r in b.itertuples()],
}
Path("website/data.js").write_text("window.DATA=" + json.dumps(data) + ";", encoding="utf-8")
print({k: len(v) for k, v in data.items()}, np.mean(data["final"]), np.mean(data["paper"]))
