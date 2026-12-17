import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  destinationApresConnexion,
  destinationMonEspace,
  destinationMonProfil,
} from "../src/lib/redirect-navigation.ts";
import { normaliserPortailCompte } from "../src/lib/portal.ts";

describe("navigation selon le portail du compte admin", () => {
  it("redirige les administrateurs vers leur portail enregistré", () => {
    assert.equal(destinationApresConnexion("admin", "edition"), "/admin/edition");
    assert.equal(destinationApresConnexion("admin", "media"), "/admin/media");
    assert.equal(destinationMonEspace("admin", "edition"), "/admin/edition");
    assert.equal(destinationMonEspace("admin", "media"), "/admin/media");
    assert.equal(destinationMonProfil("admin", "edition"), "/admin/edition/mon-profil");
    assert.equal(destinationMonProfil("admin", "media"), "/admin/media/mon-profil");
  });

  it("ne change pas les destinations des autres rôles", () => {
    assert.equal(destinationApresConnexion("editeur", "media"), "/admin/edition");
    assert.equal(destinationApresConnexion("lecteur", "edition"), "/edition");
    assert.equal(destinationApresConnexion("comptable", "media"), "/admin/comptabilite");
    assert.equal(destinationMonEspace("editeur", "media"), "/admin/edition");
    assert.equal(destinationMonProfil("comptable", "edition"), "/admin/comptabilite/mon-profil");
  });

  it("n'accepte que les portails valides du modèle utilisateur", () => {
    assert.equal(normaliserPortailCompte("edition"), "edition");
    assert.equal(normaliserPortailCompte("media"), "media");
    assert.equal(normaliserPortailCompte("production"), undefined);
    assert.equal(normaliserPortailCompte(undefined), undefined);
  });
});
