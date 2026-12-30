{
  description = "Noctalia Web App Theme template and browser extension";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "x86_64-linux"
        "aarch64-linux"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      packages = forAllSystems (
        pkgs:
        let
          template = pkgs.stdenvNoCC.mkDerivation {
            pname = "noctalia-webapp-theme";
            version = "0.4.10";
            src = ./.;

            dontBuild = true;
            dontConfigure = true;

            installPhase = ''
              runHook preInstall
              mkdir -p $out
              cp -r ./theme.json ./template.toml ./apply.sh ./native-host \
                ./extension ./xpi ./LICENSE ./PRIVACY.md ./README.md $out/
              runHook postInstall
            '';

            meta = {
              description = "Noctalia template and browser extension that theme web apps";
              homepage = "https://github.com/Kushal0924/noctalia-webapp-theme";
              license = pkgs.lib.licenses.mit;
              platforms = pkgs.lib.platforms.linux;
            };
          };
        in
        {
          inherit template;
          default = template;
        }
      );

      formatter = forAllSystems (pkgs: pkgs.nixfmt-tree);
    };
}
